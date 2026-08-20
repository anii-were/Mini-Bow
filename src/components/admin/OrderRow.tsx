"use client";

import { useState } from "react";
import { useStore } from "@/lib/store";
import type { AdminOrder, OrderStatus } from "@/lib/types";

const statusStyles: Record<OrderStatus, string> = {
  placed: "bg-gold-soft text-pink-deep",
  packed: "bg-blush/40 text-pink-dark",
  shipped: "bg-mint/50 text-[#3d6b50]",
  delivered: "bg-grad-gold text-white",
};

const statusFlow: OrderStatus[] = ["placed", "packed", "shipped", "delivered"];

export default function OrderRow({ order }: { order: AdminOrder }) {
  const { pushToast } = useStore();
  const [status, setStatus] = useState<OrderStatus>(order.status);
  const [saving, setSaving] = useState(false);

  async function updateStatus(next: OrderStatus) {
    if (next === status) return;
    setSaving(true);
    try {
      const res = await fetch(`/api/orders/${encodeURIComponent(order.orderNumber)}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ status: next }),
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok) throw new Error(data.error ?? "Update failed");
      setStatus(next);
      pushToast(`${order.orderNumber} → ${next}`, "📦");
    } catch (err) {
      pushToast(err instanceof Error ? err.message : "Update failed", "😵");
    } finally {
      setSaving(false);
    }
  }

  return (
    <li className="flex flex-col gap-3 rounded-3xl border-2 border-blush/40 bg-white p-4 sm:p-5">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="min-w-0">
          <p className="font-display font-semibold text-pink-deep">
            #{order.orderNumber}{" "}
            <span className="ml-1 font-sans text-xs font-bold text-ink-soft">
              {new Date(order.placedAt).toLocaleDateString("en-IN", {
                day: "numeric",
                month: "short",
                year: "numeric",
              })}
            </span>
          </p>
          <p className="truncate text-sm font-semibold text-ink-soft">
            {order.customerName} · {order.state} · {order.pincode}
          </p>
        </div>
        <div className="flex items-center gap-3">
          <span className="font-display text-lg font-bold text-pink-deep">
            ₹{order.total.toLocaleString("en-IN")}
          </span>
          <span className={`rounded-full px-3 py-1 text-xs font-bold capitalize ${statusStyles[status]}`}>
            {status}
          </span>
        </div>
      </div>

      <div className="flex flex-wrap gap-1.5 text-xs font-bold text-ink-soft">
        {order.items.map((it) => (
          <span key={it.slug} className="rounded-full bg-blush/25 px-2.5 py-1">
            {it.emoji} {it.name} ×{it.qty}
          </span>
        ))}
      </div>

      <div className="flex flex-wrap items-center justify-between gap-3 border-t-2 border-dashed border-blush/40 pt-3">
        <p className="text-xs font-semibold text-ink-soft">
          💳 {order.paymentMethod.toUpperCase()}
          {order.paymentMethod !== "cod" && (
            <span
              className={`ml-1.5 rounded-full px-2 py-0.5 text-[10px] font-bold uppercase tracking-wide ${
                order.payment?.status === "paid"
                  ? "bg-mint/50 text-[#3d6b50]"
                  : "bg-gold-soft text-pink-deep"
              }`}
            >
              {order.payment?.status === "paid" ? "✓ Paid" : "⏳ Pending"}
            </span>
          )}{" "}
          ·{" "}
          <a href={`mailto:${order.email}`} className="text-pink-dark hover:underline">
            {order.email}
          </a>{" "}
          · {order.phone}
          {order.whatsapp && order.whatsapp !== order.phone ? ` · WA ${order.whatsapp}` : ""}
        </p>
        <div className="flex items-center gap-1.5">
          {statusFlow.map((s) => (
            <button
              key={s}
              type="button"
              disabled={saving}
              onClick={() => updateStatus(s)}
              className={`squish rounded-full px-3 py-1.5 text-xs font-bold capitalize transition-colors disabled:opacity-50 ${
                status === s
                  ? "bg-grad-button text-white shadow-sticker"
                  : "border border-blush bg-white text-pink-dark hover:bg-blush/30"
              }`}
            >
              {s}
            </button>
          ))}
        </div>
      </div>
    </li>
  );
}
