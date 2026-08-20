"use client";

import { useEffect, useState } from "react";
import Button from "@/components/ui/Button";
import PageHero from "@/components/ui/PageHero";
import { computeTotals } from "@/lib/coupons";
import { formatPrice } from "@/lib/format";
import { PASSPORT_MIN_ORDER, PASSPORT_SIZE, WHATSAPP_NUMBER, buildPassportMessage, whatsappLink } from "@/lib/rewards";
import { INDIAN_STATES, SHIPPING_FREE_OVER, zoneForState } from "@/lib/shipping";
import { useStore } from "@/lib/store";

interface PassportResult {
  customerId: string;
  hasPassport: boolean;
  passportNumber: string | null;
  stampsEarned: number;
  stampsAfter: number;
  passportSize: number;
  newlyUnlocked: string[];
}

interface GatewayOption {
  id: string;
  emoji: string;
  label: string;
  hint: string;
}

const GATEWAY_HINTS: Record<string, string> = {
  razorpay: "UPI, cards & netbanking",
  payu: "Hosted secure page",
  paytm: "Paytm wallet & UPI",
  gpay: "Google Pay UPI",
  stripe: "International cards",
};

interface RazorpayPaymentResponse {
  razorpay_payment_id: string;
  razorpay_order_id: string;
  razorpay_signature: string;
}

interface RazorpayOptions {
  key: string;
  amount: number;
  currency: string;
  name: string;
  description: string;
  order_id: string;
  prefill: { name: string; email: string; contact: string };
  theme: { color: string };
  handler: (response: RazorpayPaymentResponse) => void;
  modal: { ondismiss: () => void };
}

interface RazorpayInstance {
  open(): void;
}

type RazorpayConstructor = new (options: RazorpayOptions) => RazorpayInstance;

declare global {
  interface Window {
    Razorpay?: RazorpayConstructor;
  }
}

let razorpayScriptPromise: Promise<RazorpayConstructor> | null = null;

function loadRazorpayScript(): Promise<RazorpayConstructor> {
  if (razorpayScriptPromise) return razorpayScriptPromise;
  razorpayScriptPromise = new Promise((resolve, reject) => {
    const existing = document.getElementById("razorpay-checkout-js");
    if (existing) {
      if (window.Razorpay) return resolve(window.Razorpay);
      razorpayScriptPromise = null;
      return reject(new Error("Payment window is still loading, try again in a moment"));
    }
    const script = document.createElement("script");
    script.id = "razorpay-checkout-js";
    script.src = "https://checkout.razorpay.com/v1/checkout.js";
    script.async = true;
    script.onload = () => {
      if (window.Razorpay) return resolve(window.Razorpay);
      razorpayScriptPromise = null;
      reject(new Error("Payment window could not be initialised"));
    };
    script.onerror = () => {
      razorpayScriptPromise = null;
      reject(new Error("Could not load the payment window — please try COD instead"));
    };
    document.body.appendChild(script);
  });
  return razorpayScriptPromise;
}

const codOption: GatewayOption = {
  id: "cod",
  emoji: "💵",
  label: "Cash on Delivery",
  hint: "Pay at your door",
};

const inputCls =
  "h-12 w-full rounded-full border-2 border-blush bg-white px-5 text-sm font-semibold text-ink transition-shadow duration-300 placeholder:text-ink-soft hover:shadow-sticker focus:border-pink focus:shadow-pop focus:outline-none";

export default function CheckoutClient() {
  const { cart, cartCount, subtotal, discount, coupon, clearCart, pushToast } = useStore();

  const [payOptions, setPayOptions] = useState<GatewayOption[]>([codOption]);
  const [pay, setPay] = useState<string>("cod");
  const [placing, setPlacing] = useState(false);
  const [orderId, setOrderId] = useState<string | null>(null);
  const [demo, setDemo] = useState(false);
  const [form, setForm] = useState({
    name: "",
    email: "",
    whatsapp: "",
    address: "",
    city: "",
    state: "",
    pincode: "",
  });
  const [hasPassport, setHasPassport] = useState(false);
  const [passportNumber, setPassportNumber] = useState("");
  const [passportLookup, setPassportLookup] = useState<
    | { found: false }
    | { found: true; customerId: string; name: string; stamps: number; passportSize: number }
    | null
  >(null);
  const [checkingPassport, setCheckingPassport] = useState(false);
  const [passportResult, setPassportResult] = useState<PassportResult | null>(null);

  useEffect(() => {
    let active = true;
    fetch("/api/payments/config")
      .then((res) => res.json().catch(() => null))
      .then((cfg: { defaultGateway?: string; gateways?: { id: string; enabled: boolean; emoji: string; name: string }[] } | null) => {
        if (!active || !cfg?.gateways) return;
        const enabled = cfg.gateways
          .filter((g) => g.enabled)
          .map((g) => ({
            id: g.id,
            emoji: g.emoji,
            label: g.name,
            hint: GATEWAY_HINTS[g.id] ?? "Online payment",
          }));
        const options = [...enabled, codOption];
        setPayOptions(options);
        const preferred = cfg.defaultGateway;
        if (preferred && (preferred === "cod" || options.some((o) => o.id === preferred))) {
          setPay(preferred);
        } else if (options.length > 0) {
          setPay(options[0].id);
        }
      })
      .catch(() => undefined);
    return () => {
      active = false;
    };
  }, []);

  function update(field: keyof typeof form) {
    return (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) =>
      setForm((f) => ({ ...f, [field]: e.target.value }));
  }

  async function lookupPassport() {
    const clean = passportNumber.trim().toUpperCase();
    if (!clean) {
      setPassportLookup(null);
      return;
    }
    setCheckingPassport(true);
    try {
      const res = await fetch(`/api/customers/${encodeURIComponent(clean)}`);
      const data = await res.json().catch(() => ({ found: false }));
      setPassportLookup(data.found ? data : { found: false });
    } catch {
      setPassportLookup({ found: false });
    } finally {
      setCheckingPassport(false);
    }
  }

  const zone = form.state ? zoneForState(form.state) : null;
  const totals = computeTotals(subtotal, coupon, form.state);

  async function runRazorpay(
    data: {
      orderNumber: string;
      passport: PassportResult | null;
      razorpay: { orderId: string; amount: number; currency: string; keyId: string };
    }
  ) {
    try {
      const Razorpay = await loadRazorpayScript();
      const options: RazorpayOptions = {
        key: data.razorpay.keyId,
        amount: data.razorpay.amount,
        currency: data.razorpay.currency,
        name: "Mini Bow",
        description: `Order ${data.orderNumber}`,
        order_id: data.razorpay.orderId,
        prefill: {
          name: form.name,
          email: form.email,
          contact: form.whatsapp,
        },
        theme: { color: "#e86a9c" },
        handler: async (response) => {
          try {
            const vr = await fetch("/api/payments/verify", {
              method: "POST",
              headers: { "Content-Type": "application/json" },
              body: JSON.stringify({
                orderNumber: data.orderNumber,
                razorpay_payment_id: response.razorpay_payment_id,
                razorpay_order_id: response.razorpay_order_id,
                razorpay_signature: response.razorpay_signature,
              }),
            });
            const vd = (await vr.json().catch(() => ({}))) as { error?: string };
            if (!vr.ok) throw new Error(vd.error ?? "Payment could not be confirmed");
            setOrderId(data.orderNumber);
            setDemo(false);
            setPassportResult(data.passport);
            clearCart();
            window.scrollTo({ top: 0, behavior: "smooth" });
          } catch (err) {
            pushToast(err instanceof Error ? err.message : "Payment could not be confirmed", "😵");
            setPlacing(false);
          }
        },
        modal: {
          ondismiss: () => {
            pushToast("Payment cancelled — your order isn't placed yet", "↩️");
            setPlacing(false);
          },
        },
      };
      new Razorpay(options).open();
    } catch (err) {
      pushToast(err instanceof Error ? err.message : "Could not open the payment window", "😵");
      setPlacing(false);
    }
  }

  async function placeOrder(e: React.FormEvent) {
    e.preventDefault();
    setPlacing(true);
    try {
      const res = await fetch("/api/orders", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          customer: { ...form },
          passport: {
            hasPassport,
            passportNumber: hasPassport ? passportNumber.trim().toUpperCase() : "",
          },
          paymentMethod: pay,
          coupon,
          items: cart.map((l) => ({
            slug: l.product.slug,
            name: l.product.name,
            emoji: l.product.emoji,
            price: l.product.price,
            qty: l.qty,
          })),
        }),
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok) {
        if (res.status === 503) {
          const id = `MB${Math.floor(100000 + Math.random() * 900000)}`;
          setOrderId(id);
          setDemo(true);
          setPassportResult(null);
          clearCart();
          return;
        }
        throw new Error(data.error ?? "Could not place order");
      }
      if (data.razorpay) {
        await runRazorpay(data);
        return;
      }
      setOrderId(data.orderNumber as string);
      setDemo(false);
      setPassportResult(data.passport ?? null);
      clearCart();
      window.scrollTo({ top: 0, behavior: "smooth" });
    } catch (err) {
      pushToast(err instanceof Error ? err.message : "Could not place order", "😵");
      setPlacing(false);
    }
  }

  if (orderId) {
    return (
      <div className="bg-grad-blush-soft">
        <div className="mx-auto flex max-w-2xl flex-col items-center gap-6 px-4 py-24 text-center sm:px-6">
          <div className="relative">
            <div className="dashed-card animate-spin-slow absolute inset-0 rounded-full opacity-50" />
            <span className="animate-bounce-soft relative inline-flex h-32 w-32 items-center justify-center rounded-full bg-grad-mint text-6xl shadow-pop-lg">
              ✅
            </span>
            <span className="animate-twinkle absolute -right-2 top-2 text-2xl text-gold">✨</span>
            <span className="animate-twinkle absolute -left-3 bottom-4 text-xl text-pink" style={{ animationDelay: "0.8s" }}>
              🎀
            </span>
          </div>
          <h1 className="animate-pop-in font-display text-4xl font-semibold text-pink-deep">
            Order placed, cutie! <span className="text-gold">🎉</span>
          </h1>
          <p className="animate-pop-in max-w-sm text-ink-soft" style={{ animationDelay: "100ms" }}>
            Your order <b className="text-pink-deep">#{orderId}</b> is being wrapped with love.
            {demo
              ? " This is a demo order — connect MongoDB to save it for real."
              : " A confirmation email is on its way."}
          </p>

          {passportResult && passportResult.stampsAfter === 0 ? (
            <div className="animate-pop-in w-full max-w-md rounded-[32px] border-2 border-blush/50 bg-grad-card p-6 text-left shadow-pop-lg" style={{ animationDelay: "180ms" }}>
              <p className="text-[11px] font-bold uppercase tracking-widest text-gold">
                🛂 Mini Bow Passport
              </p>
              <p className="mt-2 font-display text-xl font-semibold text-pink-deep">
                So close to a FREE passport!
              </p>
              <p className="mt-1.5 text-sm font-semibold text-ink-soft">
                Orders above {formatPrice(PASSPORT_MIN_ORDER)} get a FREE Mini Bow Passport plus
                your first stamp. Add a little more next time — your Customer ID{" "}
                <b className="text-pink-deep">{passportResult.customerId}</b> is saved. 💕
              </p>
            </div>
          ) : passportResult ? (
            <div className="animate-pop-in w-full max-w-md rounded-[32px] border-2 border-gold/50 bg-grad-card p-6 text-left shadow-pop-lg" style={{ animationDelay: "180ms" }}>
              <div className="flex items-center justify-between gap-3">
                <p className="text-[11px] font-bold uppercase tracking-widest text-gold">
                  🛂 Mini Bow Passport update
                </p>
                <span className="rounded-full bg-gold-soft/60 px-3 py-1 text-xs font-bold text-pink-deep">
                  +{passportResult.stampsEarned} stamp
                </span>
              </div>
              <p className="mt-2 font-display text-2xl font-semibold text-pink-deep">
                {passportResult.customerId}
              </p>
              <p className="mt-1 text-sm font-semibold text-ink">
                {passportResult.stampsAfter}/{passportResult.passportSize} stamps
              </p>
              <div className="mt-3 flex flex-wrap gap-1.5">
                {Array.from({ length: passportResult.passportSize }).map((_, i) => (
                  <span
                    key={i}
                    className={`h-3.5 w-3.5 rounded-full transition-all ${
                      i < passportResult.stampsAfter ? "bg-grad-gold shadow-sticker" : "bg-blush/60"
                    }`}
                  />
                ))}
              </div>
              {passportResult.newlyUnlocked.length > 0 && (
                <p className="animate-pop-in mt-3 rounded-2xl bg-gold-soft/60 px-4 py-2.5 text-sm font-bold text-pink-deep">
                  🎁 You&apos;ve unlocked: {passportResult.newlyUnlocked.join(", ")}!
                </p>
              )}
              <div className="mt-4 flex flex-col gap-2">
                <a
                  href={whatsappLink(
                    WHATSAPP_NUMBER,
                    buildPassportMessage({
                      orderNumber: orderId,
                      customerId: passportResult.customerId,
                      stamps: passportResult.stampsAfter,
                      passportSize: passportResult.passportSize,
                      newlyUnlocked: passportResult.newlyUnlocked,
                    })
                  )}
                  target="_blank"
                  rel="noreferrer"
                  className="btn-pop shine-hover flex h-12 items-center justify-center gap-2 rounded-full bg-grad-gold px-5 font-display text-sm font-bold text-white shadow-pop"
                >
                  Notify us on WhatsApp 📱
                </a>
                <button
                  onClick={() => {
                    navigator.clipboard
                      ?.writeText(
                        buildPassportMessage({
                          orderNumber: orderId,
                          customerId: passportResult.customerId,
                          stamps: passportResult.stampsAfter,
                          passportSize: passportResult.passportSize,
                          newlyUnlocked: passportResult.newlyUnlocked,
                        })
                      )
                      .then(() => pushToast("Message copied — paste it in email/WhatsApp", "📋"))
                      .catch(() => undefined);
                  }}
                  className="squish h-11 rounded-full border-2 border-blush bg-white/80 px-5 text-sm font-bold text-pink-deep hover:bg-white"
                >
                  Copy update message 📋
                </button>
              </div>
              <p className="mt-3 text-[11px] font-semibold text-ink-soft">
                Send this to us on WhatsApp or email after your order — we&apos;ll keep your passport
                history safe. 💕
              </p>
            </div>
          ) : demo ? (
            <p className="animate-pop-in max-w-sm rounded-2xl bg-blush/30 px-4 py-3 text-xs font-semibold text-ink-soft" style={{ animationDelay: "180ms" }}>
              🛂 Demo order — your passport stamp will be recorded once the database is connected.
            </p>
          ) : null}

          <div className="flex flex-wrap justify-center gap-4">
            <Button href="/track-order">Track order 📦</Button>
            <Button href="/shop" variant="ghost">
              Keep shopping 🛍️
            </Button>
          </div>
        </div>
      </div>
    );
  }

  if (cart.length === 0) {
    return (
      <div className="bg-grad-blush-soft">
        <PageHero
          emoji="🫧"
          eyebrow="Checkout"
          title={
            <>
              Nothing to check out{" "}
              <span className="text-shimmer bg-gradient-to-r from-pink-dark via-pink to-gold bg-clip-text text-transparent">
                yet
              </span>
            </>
          }
          subtitle="Add a few bows to your cart first, okay?"
        />
        <div className="flex justify-center pb-24">
          <Button href="/shop" size="lg">
            Browse the shop 🎀
          </Button>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-grad-blush-soft">
      <PageHero
        emoji="💳"
        eyebrow="Checkout"
        title={
          <>
            Almost{" "}
            <span className="text-shimmer bg-gradient-to-r from-pink-dark via-pink to-gold bg-clip-text text-transparent">
              there
            </span>{" "}
            ✨
          </>
        }
        subtitle={`${cartCount} cute ${cartCount === 1 ? "thing" : "things"} ready for their forever home.`}
      />

      <div className="mx-auto max-w-7xl px-4 pb-12 sm:px-6 lg:px-8">

        <form onSubmit={placeOrder} className="grid gap-10 lg:grid-cols-[1.6fr_1fr]">
          {/* left: form */}
          <div className="flex flex-col gap-10">
            {/* contact */}
            <section className="flex flex-col gap-5">
              <h2 className="flex items-center gap-3 font-display text-2xl font-semibold text-pink-deep">
                <span className="animate-pop-in flex h-9 w-9 items-center justify-center rounded-full bg-grad-blush text-base shadow-sticker">1</span>
                Contact details
              </h2>
              <div className="grid gap-4 sm:grid-cols-2">
                <input required value={form.name} onChange={update("name")} placeholder="Full name" className={inputCls} />
                <input required type="email" value={form.email} onChange={update("email")} placeholder="Email address" className={inputCls} />
                <input required type="tel" pattern="[0-9]{10}" value={form.whatsapp} onChange={update("whatsapp")} placeholder="WhatsApp number (10 digits)" className={`${inputCls} sm:col-span-2`} />
              </div>
            </section>

            {/* passport */}
            <section className="flex flex-col gap-5 rounded-[32px] border-2 border-gold/40 bg-gold-soft/20 p-6">
              <div>
                <h2 className="flex items-center gap-3 font-display text-2xl font-semibold text-pink-deep">
                  <span className="animate-pop-in flex h-9 w-9 items-center justify-center rounded-full bg-grad-gold text-base shadow-sticker">🎟️</span>
                  Mini Bow Passport
                </h2>
                <p className="mt-1.5 text-sm font-semibold text-ink-soft">
                  Free with orders above {formatPrice(PASSPORT_MIN_ORDER)} — every purchase earns 1 stamp.
                </p>
              </div>
              <div className="grid gap-3 sm:grid-cols-2">
                {[
                  { id: true as const, label: "Yes, I have one", hint: "I'll add my Customer ID" },
                  { id: false as const, label: "No, I'm new", hint: "I'll get a FREE passport" },
                ].map((opt) => (
                  <button
                    key={String(opt.id)}
                    type="button"
                    onClick={() => setHasPassport(opt.id)}
                    className={`rounded-2xl border-2 p-4 text-left transition-all duration-300 ${
                      hasPassport === opt.id ? "border-gold bg-white shadow-pop" : "border-blush/60 bg-white/60 hover:bg-white"
                    }`}
                  >
                    <span className="font-display font-semibold text-pink-deep">{opt.label}</span>
                    <span className="mt-0.5 block text-xs font-semibold text-ink-soft">{opt.hint}</span>
                  </button>
                ))}
              </div>
              {hasPassport && (
                <div className="animate-pop-in flex flex-col gap-2">
                  <div className="flex flex-col gap-2 sm:flex-row">
                    <input
                      value={passportNumber}
                      onChange={(e) => {
                        setPassportNumber(e.target.value);
                        setPassportLookup(null);
                      }}
                      onBlur={lookupPassport}
                      placeholder="Passport number / Customer ID (e.g. MB1025)"
                      className={inputCls}
                    />
                    <button
                      type="button"
                      onClick={lookupPassport}
                      className="squish h-12 shrink-0 rounded-full border-2 border-blush bg-white px-5 text-sm font-bold text-pink-deep hover:bg-white"
                    >
                      {checkingPassport ? "Checking…" : "Look up"}
                    </button>
                  </div>
                  {passportLookup?.found ? (
                    <p className="animate-pop-in rounded-2xl bg-mint/40 px-4 py-2.5 text-sm font-bold text-[#3d6b50]">
                      ✅ Found {passportLookup.customerId} — {passportLookup.stamps}/{passportLookup.passportSize ?? PASSPORT_SIZE} stamps
                    </p>
                  ) : passportLookup && !passportLookup.found ? (
                    <p className="animate-pop-in rounded-2xl bg-blush/30 px-4 py-2.5 text-sm font-bold text-pink-dark">
                      Hmm, that ID wasn&apos;t found. Double-check it or choose &quot;No, I&apos;m new&quot;.
                    </p>
                  ) : null}
                </div>
              )}
            </section>

            {/* shipping */}
            <section className="flex flex-col gap-5">
              <h2 className="flex items-center gap-3 font-display text-2xl font-semibold text-pink-deep">
                <span className="animate-pop-in flex h-9 w-9 items-center justify-center rounded-full bg-grad-blush text-base shadow-sticker" style={{ animationDelay: "80ms" }}>2</span>
                Shipping address
              </h2>
              <div className="grid gap-4 sm:grid-cols-2">
                <input required value={form.address} onChange={update("address")} placeholder="Street address" className={`${inputCls} sm:col-span-2`} />
                <input required value={form.city} onChange={update("city")} placeholder="City" className={inputCls} />
                <select
                  required
                  value={form.state}
                  onChange={update("state")}
                  className={inputCls}
                >
                  <option value="" disabled>
                    Select your state
                  </option>
                  {INDIAN_STATES.map((s) => (
                    <option key={s} value={s}>
                      {s}
                    </option>
                  ))}
                </select>
                <input required type="text" pattern="[0-9]{6}" value={form.pincode} onChange={update("pincode")} placeholder="PIN code" className={`${inputCls} sm:col-span-2`} />
              </div>
            </section>

            {/* payment */}
            <section className="flex flex-col gap-5">
              <h2 className="flex items-center gap-3 font-display text-2xl font-semibold text-pink-deep">
                <span className="animate-pop-in flex h-9 w-9 items-center justify-center rounded-full bg-grad-blush text-base shadow-sticker" style={{ animationDelay: "160ms" }}>3</span>
                Payment
              </h2>
              <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                {payOptions.map((opt) => {
                  const selected = pay === opt.id;
                  return (
                    <button
                      type="button"
                      key={opt.id}
                      onClick={() => setPay(opt.id)}
                      className={`shine-hover flex flex-col items-center gap-2 rounded-[24px] border-2 p-5 text-center transition-all duration-300 hover:-translate-y-1 ${
                        selected
                          ? "border-pink bg-white shadow-pop"
                          : "border-blush bg-white/60 hover:bg-white hover:shadow-sticker"
                      }`}
                    >
                      <span className={`squish text-3xl ${selected ? "animate-bounce-soft" : ""}`}>
                        {opt.emoji}
                      </span>
                      <span className="font-display font-semibold text-pink-deep">{opt.label}</span>
                      <span className="text-xs font-semibold text-ink-soft">{opt.hint}</span>
                      <span className={`mt-1 h-4 w-4 rounded-full border-2 ${selected ? "border-pink bg-grad-button" : "border-blush"}`} />
                    </button>
                  );
                })}
              </div>
              <p className="text-xs font-semibold text-ink-soft">
                🔌 Payment options come from your admin panel — enable a gateway to show it here.
              </p>
            </section>
          </div>

          {/* right: summary */}
          <div className="lg:sticky lg:top-24 lg:self-start">
            <div className="flex flex-col gap-5 rounded-[32px] border border-blush/50 bg-grad-card p-6 shadow-pop-lg sm:p-7">
              <h2 className="font-display text-2xl font-semibold text-pink-deep">Your order</h2>

              <div className="flex flex-col gap-3">
                {cart.map((line) => (
                  <div key={line.product.id} className="flex items-center gap-3">
                    <span className="flex h-12 w-12 items-center justify-center rounded-2xl text-2xl shadow-sticker" style={{ background: line.product.gradient }}>
                      {line.product.emoji}
                    </span>
                    <div className="min-w-0 flex-1">
                      <div className="truncate text-sm font-bold text-pink-deep">{line.product.name}</div>
                      <div className="text-xs font-semibold text-ink-soft">Qty {line.qty}</div>
                    </div>
                    <div className="text-sm font-bold text-ink">{formatPrice(line.product.price * line.qty)}</div>
                  </div>
                ))}
              </div>

              {/* free passport promo */}
              <div className={`rounded-2xl px-4 py-3 text-sm font-semibold ${
                subtotal >= PASSPORT_MIN_ORDER
                  ? "animate-pop-in bg-mint/40 text-[#3d6b50]"
                  : "bg-blush/25 text-pink-deep"
              }`}>
                {subtotal >= PASSPORT_MIN_ORDER ? (
                  <>
                    🎉 Your order unlocks a <b>FREE Mini Bow Passport</b> + 1 stamp!
                  </>
                ) : (
                  <>
                    🛂 Free Mini Bow Passport with orders above{" "}
                    {formatPrice(PASSPORT_MIN_ORDER)} — add{" "}
                    <b>{formatPrice(PASSPORT_MIN_ORDER - subtotal)}</b> more.
                  </>
                )}
              </div>

              <div className="flex flex-col gap-2.5 border-t-2 border-dashed border-blush/60 pt-4 text-sm font-semibold text-ink">
                <div className="flex justify-between">
                  <span>Subtotal ({cartCount} items)</span>
                  <span>{formatPrice(subtotal)}</span>
                </div>
                {discount > 0 && (
                  <div className="flex justify-between text-pink-dark">
                    <span>Discount</span>
                    <span>− {formatPrice(discount)}</span>
                  </div>
                )}
                <div className="flex justify-between">
                  <span>Shipping</span>
                  <span>{totals.shipping === 0 ? "FREE" : formatPrice(totals.shipping)}</span>
                </div>
                {form.state && (
                  <p className="-mt-1 text-[11px] font-semibold text-ink-soft">
                    {zone
                      ? `To ${form.state} (${zone.label}) • ${zone.eta}`
                      : `To ${form.state}`}
                    {totals.shipping === 0 && subtotal < SHIPPING_FREE_OVER && " • FREESHIP coupon"}
                  </p>
                )}
                <div className="mt-1 flex justify-between border-t-2 border-dashed border-blush/60 pt-3">
                  <span className="font-display text-lg font-semibold text-pink-deep">Total</span>
                  <span className="font-display text-2xl font-semibold text-pink-deep">{formatPrice(totals.total)}</span>
                </div>
              </div>

              <button
                type="submit"
                disabled={placing}
                className={`btn-pop shine-hover flex w-full items-center justify-center gap-2 rounded-full px-8 py-4 font-display text-lg font-semibold text-white shadow-pop ${
                  placing ? "bg-gold opacity-80" : "bg-grad-button"
                }`}
              >
                {placing ? "Wrapping your order… 🎀" : `Place order · ${formatPrice(totals.total)}`}
              </button>
              <p className="text-center text-[11px] font-semibold text-ink-soft">
                🔒 Your details are safe with us
              </p>
            </div>
          </div>
        </form>
      </div>
    </div>
  );
}
