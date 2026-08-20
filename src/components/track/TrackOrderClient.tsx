"use client";

import { useState, type FormEvent } from "react";
import Button from "@/components/ui/Button";
import { formatPrice } from "@/lib/format";
import type { OrderSummary, OrderStatus } from "@/lib/types";

const inputCls =
  "h-12 w-full rounded-full border-2 border-blush bg-white px-5 text-sm font-semibold text-ink placeholder:text-ink-soft focus:border-pink focus:outline-none";

const steps: { key: OrderStatus; label: string; emoji: string }[] = [
  { key: "placed", label: "Order placed", emoji: "🧺" },
  { key: "packed", label: "Packed with love", emoji: "🎀" },
  { key: "shipped", label: "On the way", emoji: "🚚" },
  { key: "delivered", label: "Delivered", emoji: "💝" },
];

export default function TrackOrderClient() {
  const [orderNumber, setOrderNumber] = useState("");
  const [status, setStatus] = useState<"idle" | "loading" | "notfound" | "error">("idle");
  const [notice, setNotice] = useState("");
  const [result, setResult] = useState<OrderSummary | null>(null);

  async function handleSubmit(e: FormEvent) {
    e.preventDefault();
    const code = orderNumber.trim().toUpperCase();
    if (!code) return;
    setStatus("loading");
    setResult(null);
    setNotice("");
    try {
      const res = await fetch(`/api/orders/${encodeURIComponent(code)}`);
      const data = await res.json().catch(() => ({}));
      if (res.status === 503) {
        setStatus("error");
        setNotice("Tracking needs a database. Restart the app with MONGODB_URI configured.");
        return;
      }
      if (!res.ok) {
        setStatus("notfound");
        return;
      }
      setResult(data as OrderSummary);
      setStatus("idle");
    } catch {
      setStatus("error");
      setNotice("Something went wrong. Please try again.");
    }
  }

  const currentIndex = result ? steps.findIndex((s) => s.key === result.status) : -1;

  return (
    <div className="flex w-full max-w-2xl flex-col gap-8">
      <form onSubmit={handleSubmit} className="flex flex-col gap-4 sm:flex-row">
        <input
          value={orderNumber}
          onChange={(e) => setOrderNumber(e.target.value)}
          className={`${inputCls} sm:flex-1`}
          placeholder="MB-H5K2A8317"
          aria-label="Order number"
        />
        <Button type="submit" variant="dark" disabled={status === "loading"} className="sm:w-40">
          {status === "loading" ? "Looking…" : "Track 📦"}
        </Button>
      </form>

      {status === "notfound" && (
        <div className="dashed-card rounded-3xl bg-white/70 p-8 text-center">
          <span className="text-4xl">🔎</span>
          <p className="mt-3 font-display text-xl font-semibold text-pink-deep">
            We could not find that order
          </p>
          <p className="mt-1 text-sm text-ink-soft">
            Double-check the order number (it looks like <b>MB-XXXXXXX</b>) and try again.
          </p>
        </div>
      )}

      {status === "error" && (
        <div className="dashed-card rounded-3xl bg-white/70 p-8 text-center">
          <span className="text-4xl">😵</span>
          <p className="mt-3 font-display text-xl font-semibold text-pink-deep">Tracking is on a break</p>
          <p className="mt-1 text-sm text-ink-soft">{notice}</p>
        </div>
      )}

      {status === "loading" && (
        <div className="dashed-card animate-pulse rounded-3xl bg-white/70 p-10 text-center font-display text-lg font-semibold text-pink-deep">
          Unwrapping your order… 🎀
        </div>
      )}

      {result && (
        <div className="flex flex-col gap-8 rounded-[32px] border border-blush/50 bg-grad-card p-6 shadow-pop-lg sm:p-8">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div>
              <p className="text-[11px] font-bold uppercase tracking-widest text-ink-soft">
                Order <b className="text-pink-deep">{result.orderNumber}</b>
              </p>
              <p className="text-sm font-semibold text-ink-soft">
                Placed {new Date(result.placedAt).toLocaleDateString("en-IN", { day: "numeric", month: "short", year: "numeric" })}
                {" · "}
                {result.paymentMethod.toUpperCase()}
                {result.paymentMethod !== "cod" && result.payment?.status === "paid"
                  ? " · ✓ Paid"
                  : result.paymentMethod !== "cod"
                    ? " · ⏳ Awaiting payment"
                    : ""}
              </p>
            </div>
            <span className="rounded-full bg-grad-blush px-4 py-1.5 text-xs font-extrabold uppercase tracking-wide text-pink-deep shadow-sticker">
              {steps[currentIndex]?.emoji} {result.status}
            </span>
          </div>

          {/* timeline */}
          <div className="flex items-center">
            {steps.map((step, i) => {
              const done = i <= currentIndex;
              const current = i === currentIndex;
              return (
                <div key={step.key} className={`flex items-center ${i > 0 ? "flex-1" : ""}`}>
                  {i > 0 && (
                    <div className={`h-1 flex-1 rounded-full ${i <= currentIndex ? "bg-grad-button" : "bg-blush/60"}`} />
                  )}
                  <div className="flex flex-col items-center gap-1.5 px-1 text-center">
                    <span
                      className={`flex h-14 w-14 items-center justify-center rounded-full text-2xl shadow-sticker transition-colors ${
                        done ? "bg-grad-button" : "bg-white/70"
                      } ${current ? "animate-pulse" : ""}`}
                    >
                      {step.emoji}
                    </span>
                    <span className={`text-[11px] font-bold ${done ? "text-pink-deep" : "text-ink-soft/70"}`}>
                      {step.label}
                    </span>
                  </div>
                </div>
              );
            })}
          </div>

          {/* items */}
          <div className="flex flex-col gap-3 border-t-2 border-dashed border-blush/60 pt-5">
            {result.items.map((it) => (
              <div key={it.slug} className="flex items-center gap-3">
                <span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-white text-2xl shadow-sticker">
                  {it.emoji}
                </span>
                <div className="min-w-0 flex-1">
                  <div className="truncate text-sm font-bold text-pink-deep">{it.name}</div>
                  <div className="text-xs font-semibold text-ink-soft">Qty {it.qty}</div>
                </div>
                <div className="text-sm font-bold text-ink">{formatPrice(it.price * it.qty)}</div>
              </div>
            ))}
          </div>

          <div className="flex flex-col gap-2.5 border-t-2 border-dashed border-blush/60 pt-4 text-sm font-semibold text-ink">
            <div className="flex justify-between">
              <span>Subtotal</span>
              <span>{formatPrice(result.subtotal)}</span>
            </div>
            {result.discount > 0 && (
              <div className="flex justify-between text-pink-dark">
                <span>Discount{result.coupon ? ` (${result.coupon})` : ""}</span>
                <span>− {formatPrice(result.discount)}</span>
              </div>
            )}
            <div className="flex justify-between">
              <span>Shipping</span>
              <span>{result.shipping === 0 ? "FREE" : formatPrice(result.shipping)}</span>
            </div>
            <div className="mt-1 flex justify-between border-t-2 border-dashed border-blush/60 pt-3">
              <span className="font-display text-lg font-semibold text-pink-deep">Total</span>
              <span className="font-display text-2xl font-semibold text-pink-deep">
                {formatPrice(result.total)}
              </span>
            </div>
          </div>

          <p className="text-center text-[11px] font-semibold text-ink-soft">
            For {result.customerName} · 💝 thanks for supporting handmade
          </p>
        </div>
      )}
    </div>
  );
}
