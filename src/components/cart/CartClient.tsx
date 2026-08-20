"use client";

import Link from "next/link";
import { useState } from "react";
import PageHero from "@/components/ui/PageHero";
import ProductArt from "@/components/ui/ProductArt";
import QtyStepper from "@/components/ui/QtyStepper";
import Button from "@/components/ui/Button";
import { getCoupon } from "@/lib/coupons";
import { formatPrice } from "@/lib/format";
import { INDIAN_STATES, SHIPPING_FREE_OVER, estimateShipping, zoneForState } from "@/lib/shipping";
import { useStore } from "@/lib/store";

export default function CartClient() {
  const {
    cart,
    cartCount,
    subtotal,
    discount,
    shipping,
    total,
    coupon,
    setQty,
    removeFromCart,
    setCoupon,
    pushToast,
  } = useStore();

  const [codeInput, setCodeInput] = useState("");
  const [error, setError] = useState("");
  const [estState, setEstState] = useState("");

  const remainingForFreeShip = SHIPPING_FREE_OVER - subtotal;

  const estShipping = estimateShipping(subtotal, estState);
  const estZone = estState ? zoneForState(estState) : null;
  const displayShipping = estState ? estShipping : shipping;
  const displayTotal = total - shipping + displayShipping;

  function applyCode(e: React.FormEvent) {
    e.preventDefault();
    const c = getCoupon(codeInput);
    if (!c) {
      setError("Hmm, that code doesn't exist 🤔");
      return;
    }
    if (subtotal < c.minSpend) {
      setError(`This code needs a ${formatPrice(c.minSpend)}+ order`);
      return;
    }
    setCoupon(c.code);
    setError("");
    setCodeInput("");
    pushToast("Coupon applied", "🎟️");
  }

  if (cart.length === 0) {
    return (
      <div className="bg-grad-blush-soft">
        <PageHero
          emoji="🛍️"
          eyebrow="Cart"
          title={
            <>
              Your cart is feeling{" "}
              <span className="text-shimmer bg-gradient-to-r from-pink-dark via-pink to-gold bg-clip-text text-transparent">
                light
              </span>
            </>
          }
          subtitle="Fill it up with adorable bows, clips and gift sets."
        />
        <div className="flex justify-center pb-24">
          <Button href="/shop" size="lg">
            Start shopping 🎀
          </Button>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-grad-blush-soft">
      <PageHero
        emoji="🛍️"
        eyebrow="Cart"
        title={
          <>
            Your{" "}
            <span className="text-shimmer bg-gradient-to-r from-pink-dark via-pink to-gold bg-clip-text text-transparent">
              cart
            </span>
          </>
        }
        subtitle={`${cartCount} cute ${cartCount === 1 ? "thing" : "things"} waiting to come home 💗`}
      />

      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
          {/* items */}
          <div className="flex flex-col gap-5">
            {cart.map((line) => (
              <div
                key={line.product.id}
                className="shine-hover group flex gap-4 rounded-[28px] border border-blush/50 bg-card p-4 shadow-card transition-shadow hover:shadow-pop-lg sm:p-5"
              >
                <Link
                  href={`/shop/${line.product.slug}`}
                  className="shrink-0 transition-transform duration-500 group-hover:-rotate-3 group-hover:scale-105"
                >
                  <ProductArt
                    emoji={line.product.emoji}
                    gradient={line.product.gradient}
                    image={line.product.image}
                    size="sm"
                    className="h-24 w-24 rounded-2xl sm:h-28 sm:w-28"
                  />
                </Link>

                <div className="flex flex-1 flex-col gap-2">
                  <div className="flex items-start justify-between gap-3">
                    <div>
                      <span className="text-[11px] font-bold uppercase tracking-widest text-ink-soft">
                        {line.product.category}
                      </span>
                      <Link
                        href={`/shop/${line.product.slug}`}
                        className="block font-display text-lg font-semibold leading-tight text-pink-deep hover:text-pink-dark"
                      >
                        {line.product.name}
                      </Link>
                    </div>
                    <button
                      onClick={() => removeFromCart(line.product.id)}
                      aria-label={`Remove ${line.product.name}`}
                      className="squish flex h-9 w-9 items-center justify-center rounded-full text-base text-ink-soft hover:bg-blush/40 hover:text-pink-dark"
                    >
                      🗑️
                    </button>
                  </div>

                  <div className="mt-auto flex flex-wrap items-center justify-between gap-3">
                    <QtyStepper
                      size="sm"
                      qty={line.qty}
                      onChange={(q) => setQty(line.product.id, q)}
                    />
                    <div className="text-right">
                      <div className="font-display text-lg font-semibold text-pink-deep">
                        {formatPrice(line.product.price * line.qty)}
                      </div>
                      <div className="text-xs text-ink-soft">
                        {formatPrice(line.product.price)} each
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            ))}

            <div className="mt-2">
              <Button href="/shop" variant="ghost" size="sm">
                ← Keep shopping
              </Button>
            </div>
          </div>

          {/* summary */}
          <div className="lg:sticky lg:top-24 lg:self-start">
            <div className="flex flex-col gap-5 rounded-[32px] border border-blush/50 bg-grad-card p-6 shadow-pop-lg sm:p-7">
              <h2 className="font-display text-2xl font-semibold text-pink-deep">Order summary</h2>

              {/* free shipping progress */}
              {remainingForFreeShip > 0 ? (
                <div className="rounded-2xl bg-blush/25 px-4 py-3 text-sm font-semibold text-pink-deep">
                  <p className="mb-2">
                    You&apos;re {formatPrice(remainingForFreeShip)} away from <b>free shipping!</b> 🚚
                  </p>
                  <div className="h-2.5 overflow-hidden rounded-full bg-white">
                    <div
                      className="relative h-full rounded-full bg-grad-button transition-all duration-500"
                      style={{
                        width: `${Math.min(100, (subtotal / SHIPPING_FREE_OVER) * 100)}%`,
                      }}
                    >
                      <span className="animate-bounce-soft absolute -right-1 top-1/2 -translate-y-1/2 text-sm">
                        🚚
                      </span>
                    </div>
                  </div>
                </div>
              ) : (
                <div className="animate-pop-in rounded-2xl bg-mint/40 px-4 py-3 text-sm font-bold text-[#3d6b50]">
                  🎉 Yay! You&apos;ve unlocked free shipping.
                </div>
              )}

              <div className="flex flex-col gap-2.5 text-sm font-semibold text-ink">
                <div className="flex justify-between">
                  <span>Subtotal</span>
                  <span>{formatPrice(subtotal)}</span>
                </div>
                {discount > 0 && (
                  <div className="flex justify-between text-pink-dark">
                    <span>Coupon ({coupon})</span>
                    <span>− {formatPrice(discount)}</span>
                  </div>
                )}
                <div className="flex justify-between">
                  <span>Shipping</span>
                  <span>
                    {displayShipping === 0 ? "FREE" : formatPrice(displayShipping)}
                    {estState && displayShipping > 0 && ` · ${estState}`}
                  </span>
                </div>
              </div>

              {/* shipping estimator */}
              <div className="rounded-2xl border border-blush/50 bg-white/70 p-4">
                <label className="mb-2 flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-ink-soft">
                  🚚 Estimate shipping for your area
                </label>
                <select
                  value={estState}
                  onChange={(e) => setEstState(e.target.value)}
                  className="h-11 w-full rounded-full border-2 border-blush bg-white px-4 text-sm font-semibold text-ink focus:border-pink focus:outline-none"
                >
                  <option value="">Select your state</option>
                  {INDIAN_STATES.map((s) => (
                    <option key={s} value={s}>
                      {s}
                    </option>
                  ))}
                </select>
                {estState && (
                  <p className="animate-pop-in mt-2 text-xs font-bold text-pink-deep">
                    {displayShipping === 0
                      ? "🎉 Free shipping to your area"
                      : `${estZone ? `${estZone.label} • ` : ""}${formatPrice(displayShipping)} • ${estZone ? estZone.eta : ""}`}
                  </p>
                )}
              </div>

              {/* coupon */}
              {coupon ? (
                <div className="animate-pop-in flex items-center justify-between rounded-2xl border border-gold bg-gold-soft/50 px-4 py-3">
                  <span className="flex items-center gap-2 text-sm font-bold text-pink-deep">
                    🎟️ {coupon}
                  </span>
                  <button
                    onClick={() => setCoupon(null)}
                    className="squish rounded-full bg-white px-3 py-1 text-xs font-bold text-ink-soft hover:text-pink-dark"
                  >
                    Remove
                  </button>
                </div>
              ) : (
                <form onSubmit={applyCode} className="flex gap-2">
                  <input
                    value={codeInput}
                    onChange={(e) => setCodeInput(e.target.value)}
                    placeholder="Coupon code 🎟️"
                    className="h-12 min-w-0 flex-1 rounded-full border-2 border-blush bg-white px-4 text-sm font-semibold text-ink placeholder:text-ink-soft focus:border-pink focus:outline-none"
                  />
                  <button
                    type="submit"
                    className="btn-pop shine-hover h-12 rounded-full bg-grad-gold px-5 font-display text-sm font-bold text-white shadow-pop"
                  >
                    Apply
                  </button>
                </form>
              )}
              {error && <p className="text-xs font-bold text-pink-dark">{error}</p>}

              <div className="flex justify-between border-t-2 border-dashed border-blush/60 pt-4">
                <span className="font-display text-lg font-semibold text-pink-deep">Total</span>
                <span className="font-display text-2xl font-semibold text-pink-deep">
                  {formatPrice(displayTotal)}
                </span>
              </div>

              <Button href="/checkout" size="lg" className="w-full">
                Checkout 💳
              </Button>
              <p className="text-center text-[11px] font-semibold text-ink-soft">
                Secure checkout — UPI, cards, netbanking & COD
              </p>
            </div>
          </div>
        </div>
      </div>
  );
}
