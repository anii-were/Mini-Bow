import { NextResponse } from "next/server";
import { requireAdmin } from "@/lib/auth";
import { connectDb } from "@/lib/db";
import { computeTotals, getCoupon } from "@/lib/coupons";
import { CustomerModel, createCustomerId } from "@/lib/models/Customer";
import { generateOrderNumber, OrderModel, toAdminOrder, toOrderSummary } from "@/lib/models/Order";
import { ProductModel } from "@/lib/models/Product";
import { GATEWAY_ORDER } from "@/lib/payments";
import { createRazorpayOrder, loadRazorpayConfig, RazorpayError } from "@/lib/razorpay";
import { PASSPORT_MIN_ORDER, PASSPORT_SIZE, newRewards } from "@/lib/rewards";

const PAYMENT_METHODS = ["cod", ...GATEWAY_ORDER] as const;

interface BodyItem {
  slug?: unknown;
  name?: unknown;
  emoji?: unknown;
  price?: unknown;
  qty?: unknown;
}

interface OrderBody {
  items?: BodyItem[];
  customer?: Record<string, unknown>;
  paymentMethod?: string;
  coupon?: string;
  passport?: { hasPassport?: unknown; passportNumber?: unknown };
}

export async function GET() {
  if (!(await requireAdmin())) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }
  const conn = await connectDb();
  if (!conn) {
    return NextResponse.json({ error: "Database not connected" }, { status: 503 });
  }
  const docs = await OrderModel.find().sort({ createdAt: -1 });
  return NextResponse.json(
    docs.map((doc) => toAdminOrder(doc.toObject() as Parameters<typeof toAdminOrder>[0]))
  );
}

export async function POST(request: Request) {
  const conn = await connectDb();
  if (!conn) {
    return NextResponse.json({ error: "Database not connected" }, { status: 503 });
  }

  const body = (await request.json().catch(() => null)) as OrderBody | null;
  if (!body) {
    return NextResponse.json({ error: "Invalid body" }, { status: 400 });
  }

  const items = Array.isArray(body.items) ? body.items : null;
  if (!items || items.length === 0) {
    return NextResponse.json({ error: "Your cart is empty" }, { status: 400 });
  }

  const customer = body.customer;
  const required = ["name", "email", "whatsapp", "address", "city", "state", "pincode"];
  if (
    !customer ||
    required.some((key) => typeof customer[key] !== "string" || !String(customer[key]).trim())
  ) {
    return NextResponse.json(
      { error: "Customer details are required" },
      { status: 400 }
    );
  }

  const customerName = String(customer.name).trim();
  const customerEmail = String(customer.email).trim();
  const customerWhatsapp = String(customer.whatsapp).trim();
  const customerPhone =
    typeof customer.phone === "string" && customer.phone.trim() ? customer.phone.trim() : customerWhatsapp;

  const wantsPassport = body.passport?.hasPassport === true;
  const passportInput =
    typeof body.passport?.passportNumber === "string"
      ? body.passport.passportNumber.trim().toUpperCase()
      : "";

  if (wantsPassport && !passportInput) {
    return NextResponse.json(
      { error: "Please enter your Passport number / Customer ID" },
      { status: 400 }
    );
  }

  const paymentMethod = body.paymentMethod as string;
  if (!PAYMENT_METHODS.includes(paymentMethod as (typeof PAYMENT_METHODS)[number])) {
    return NextResponse.json({ error: "Invalid payment method" }, { status: 400 });
  }

  const cleanItems = items.slice(0, 50).map((it) => ({
    slug: typeof it.slug === "string" ? it.slug : "",
    name: typeof it.name === "string" ? it.name : "",
    emoji: typeof it.emoji === "string" && it.emoji ? it.emoji : "🎀",
    price: Number(it.price),
    qty: Math.max(1, Math.min(10, Math.round(Number(it.qty) || 1))),
  }));
  if (cleanItems.some((it) => !it.name || !it.slug || !Number.isFinite(it.price) || it.price < 0)) {
    return NextResponse.json({ error: "Invalid items" }, { status: 400 });
  }

  const docs = await ProductModel.find({ slug: { $in: [...new Set(cleanItems.map((i) => i.slug))] } });
  const priceBySlug = new Map(docs.map((d) => [d.slug, d.price]));
  const missing = cleanItems.find((it) => !priceBySlug.has(it.slug));
  if (missing) {
    return NextResponse.json(
      { error: `Product "${missing.name}" is no longer available` },
      { status: 400 }
    );
  }

  const couponCode = typeof body.coupon === "string" ? (getCoupon(body.coupon)?.code ?? null) : null;
  const subtotal = cleanItems.reduce((sum, it) => sum + priceBySlug.get(it.slug)! * it.qty, 0);
  const totals = computeTotals(subtotal, couponCode, String(customer.state));

  const itemsWithPrice = cleanItems.map((it) => ({
    ...it,
    price: priceBySlug.get(it.slug)!,
  }));

  // ── Online payment: initiate the gateway session BEFORE any DB writes ──
  let razorpayCheckout: {
    orderId: string;
    amount: number;
    currency: string;
    keyId: string;
  } | null = null;
  let orderNumber: string | null = null;

  if (paymentMethod !== "cod") {
    if (paymentMethod === "razorpay") {
      const rzp = await loadRazorpayConfig();
      if (!rzp) {
        return NextResponse.json(
          { error: "Razorpay isn't configured yet. Please choose Cash on Delivery." },
          { status: 400 }
        );
      }
      orderNumber = generateOrderNumber();
      try {
        const rzpOrder = await createRazorpayOrder(rzp, {
          amountPaise: Math.round(totals.total * 100),
          currency: "INR",
          receipt: orderNumber,
          notes: { orderNumber, customer: customerName, whatsapp: customerWhatsapp },
        });
        razorpayCheckout = {
          orderId: rzpOrder.id,
          amount: rzpOrder.amountPaise,
          currency: rzpOrder.currency,
          keyId: rzp.keyId,
        };
      } catch (err) {
        if (err instanceof RazorpayError) {
          return NextResponse.json({ error: err.message }, { status: err.status });
        }
        return NextResponse.json(
          { error: "Could not start payment. Please try COD instead." },
          { status: 502 }
        );
      }
    } else {
      return NextResponse.json(
        { error: `${paymentMethod} isn't available yet. Please choose Cash on Delivery.` },
        { status: 400 }
      );
    }
  }

  // ── Passport: create/update the customer record and award 1 stamp ──
  const qualifies = subtotal >= PASSPORT_MIN_ORDER;
  let passportRecord = {
    customerId: "",
    hasPassport: false,
    passportNumber: null as string | null,
    stampsEarned: 0,
    stampsAfter: 0,
    passportSize: PASSPORT_SIZE,
    newlyUnlocked: [] as string[],
  };

  if (wantsPassport) {
    const existing = await CustomerModel.findOne({ customerId: passportInput });
    if (!existing) {
      return NextResponse.json(
        {
          error: `Passport "${passportInput}" not found. Double-check your Customer ID or select "No, I'm new".`,
        },
        { status: 400 }
      );
    }
    const prevStamps = existing.stamps ?? 0;
    const nextStamps = prevStamps + 1;
    existing.stamps = nextStamps;
    existing.ordersCount = (existing.ordersCount ?? 0) + 1;
    existing.lastOrderAt = new Date();
    existing.passportActive = true;
    await existing.save();
    passportRecord = {
      customerId: existing.customerId,
      hasPassport: true,
      passportNumber: existing.customerId,
      stampsEarned: 1,
      stampsAfter: nextStamps,
      passportSize: PASSPORT_SIZE,
      newlyUnlocked: newRewards(prevStamps, nextStamps).map((r) => r.label),
    };
  } else {
    // Reuse an existing record for the same WhatsApp number to avoid duplicates.
    const existing = await CustomerModel.findOne({ whatsapp: customerWhatsapp });
    if (existing) {
      const prevStamps = existing.stamps ?? 0;
      const nextStamps = prevStamps + 1;
      existing.name = customerName;
      existing.email = customerEmail;
      existing.stamps = nextStamps;
      existing.ordersCount = (existing.ordersCount ?? 0) + 1;
      existing.lastOrderAt = new Date();
      existing.passportActive = true;
      await existing.save();
      passportRecord = {
        customerId: existing.customerId,
        hasPassport: true,
        passportNumber: existing.customerId,
        stampsEarned: 1,
        stampsAfter: nextStamps,
        passportSize: PASSPORT_SIZE,
        newlyUnlocked: newRewards(prevStamps, nextStamps).map((r) => r.label),
      };
    } else if (qualifies) {
      // First qualifying order → issue the free passport with their first stamp.
      const customerId = await createCustomerId();
      await CustomerModel.create({
        customerId,
        name: customerName,
        whatsapp: customerWhatsapp,
        email: customerEmail,
        passportActive: true,
        stamps: 1,
        ordersCount: 1,
        lastOrderAt: new Date(),
      });
      passportRecord = {
        customerId,
        hasPassport: false,
        passportNumber: null,
        stampsEarned: 1,
        stampsAfter: 1,
        passportSize: PASSPORT_SIZE,
        newlyUnlocked: newRewards(0, 1).map((r) => r.label),
      };
    } else {
      // Below the minimum → track the customer but no passport/stamp yet.
      const customerId = await createCustomerId();
      await CustomerModel.create({
        customerId,
        name: customerName,
        whatsapp: customerWhatsapp,
        email: customerEmail,
        passportActive: false,
        stamps: 0,
        ordersCount: 1,
        lastOrderAt: new Date(),
      });
      passportRecord = {
        customerId,
        hasPassport: false,
        passportNumber: null,
        stampsEarned: 0,
        stampsAfter: 0,
        passportSize: PASSPORT_SIZE,
        newlyUnlocked: [],
      };
    }
  }

  const orderCustomer = {
    name: customerName,
    email: customerEmail,
    phone: customerPhone,
    whatsapp: customerWhatsapp,
    address: String(customer.address),
    city: String(customer.city),
    state: String(customer.state),
    pincode: String(customer.pincode),
  };

  for (let attempt = 0; attempt < 3; attempt++) {
    try {
      const doc = await OrderModel.create({
        orderNumber: orderNumber ?? generateOrderNumber(),
        items: itemsWithPrice,
        subtotal: totals.subtotal,
        discount: totals.discount,
        shipping: totals.shipping,
        total: totals.total,
        coupon: couponCode,
        paymentMethod,
        customer: orderCustomer,
        passport: passportRecord,
        payment: razorpayCheckout
          ? {
              method: "razorpay",
              gatewayOrderId: razorpayCheckout.orderId,
              status: "pending",
            }
          : undefined,
      });
      const summary = toOrderSummary(doc.toObject() as Parameters<typeof toOrderSummary>[0]);
      const response = razorpayCheckout ? { ...summary, razorpay: razorpayCheckout } : summary;
      return NextResponse.json(response, { status: 201 });
    } catch (err) {
      if ((err as { code?: number }).code === 11000 && !orderNumber && attempt < 2) continue;
      throw err;
    }
  }
  throw new Error("unreachable");
}
