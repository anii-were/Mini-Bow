import { NextResponse } from "next/server";
import { connectDb } from "@/lib/db";
import { OrderModel, toOrderSummary } from "@/lib/models/Order";
import { loadRazorpayConfig, verifyRazorpaySignature } from "@/lib/razorpay";

export const dynamic = "force-dynamic";

export async function POST(request: Request) {
  const conn = await connectDb();
  if (!conn) {
    return NextResponse.json({ error: "Database not connected" }, { status: 503 });
  }

  const rzp = await loadRazorpayConfig();
  if (!rzp) {
    return NextResponse.json(
      { error: "Razorpay isn't configured" },
      { status: 400 }
    );
  }

  const body = (await request.json().catch(() => null)) as {
    orderNumber?: unknown;
    razorpay_payment_id?: unknown;
    razorpay_order_id?: unknown;
    razorpay_signature?: unknown;
  } | null;

  const orderNumber =
    typeof body?.orderNumber === "string" ? body.orderNumber.trim().toUpperCase() : "";
  const paymentId = typeof body?.razorpay_payment_id === "string" ? body.razorpay_payment_id : "";
  const gatewayOrderId =
    typeof body?.razorpay_order_id === "string" ? body.razorpay_order_id : "";
  const signature = typeof body?.razorpay_signature === "string" ? body.razorpay_signature : "";

  if (!orderNumber || !paymentId || !gatewayOrderId || !signature) {
    return NextResponse.json({ error: "Missing payment verification details" }, { status: 400 });
  }

  const doc = await OrderModel.findOne({ orderNumber });
  if (!doc) {
    return NextResponse.json({ error: "Order not found" }, { status: 404 });
  }
  if (doc.paymentMethod !== "razorpay") {
    return NextResponse.json({ error: "Order was not placed with Razorpay" }, { status: 400 });
  }
  if (doc.payment?.gatewayOrderId && doc.payment.gatewayOrderId !== gatewayOrderId) {
    return NextResponse.json({ error: "Payment does not match this order" }, { status: 400 });
  }

  if (doc.payment?.status === "paid") {
    return NextResponse.json({ ok: true, orderNumber });
  }

  const valid = verifyRazorpaySignature(
    { orderId: gatewayOrderId, paymentId, signature },
    rzp.keySecret
  );
  if (!valid) {
    return NextResponse.json({ error: "Payment verification failed" }, { status: 400 });
  }

  doc.payment = {
    method: "razorpay",
    gatewayOrderId: doc.payment?.gatewayOrderId ?? gatewayOrderId,
    gatewayPaymentId: paymentId,
    status: "paid",
    paidAt: new Date(),
  };
  await doc.save();

  return NextResponse.json(
    toOrderSummary(doc.toObject() as Parameters<typeof toOrderSummary>[0])
  );
}
