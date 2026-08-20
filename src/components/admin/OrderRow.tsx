"use client";

import { useState } from "react";
import { useStore } from "@/lib/store";
import type { AdminOrder, OrderStatus } from "@/lib/types";

const statusStyles: Record<OrderStatus, string> = {
  placed: "bg-gold text-bg border border-[#ffee55]",
  packed: "bg-blush text-bg border border-blush-soft",
  shipped: "bg-mint text-bg border border-[#88ffbb]",
  delivered: "bg-gold text-bg border border-[#ffee55]",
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
      pushToast(`${order.orderNumber} -> ${next}`, "📦");
    } catch (err) {
      pushToast(err instanceof Error ? err.message : "Update failed", "😵");
    } finally {
      setSaving(false);
    }
  }

  return (
    <li className="flex flex-col gap-3 border-2 border-secondary bg-card p-4">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="min-w-0">
          <p className="font-display text-[10px] text-ink">
            #{order.orderNumber}{" "}
            <span className="ml-1 font-sans text-xs text-ink-soft">
              {new Date(order.placedAt).toLocaleDateString("en-IN", {
                day: "numeric",
                month: "short",
                year: "numeric",
              })}
            </span>
          </p>
          <p className="truncate text-sm text-ink-soft">
            {order.customerName} · {order.state} · {order.pincode}
          </p>
        </div>
        <div className="flex items-center gap-3">
          <span className="font-display text-sm font-bold text-gold">
            ₹{order.total.toLocaleString("en-IN")}
          </span>
          <span className={`px-2 py-0.5 text-[9px] font-bold uppercase ${statusStyles[status]}`}>
            {status}
          </span>
        </div>
      </div>

      <div className="flex flex-wrap gap-1 text-xs text-ink-soft">
        {order.items.map((it) => (
          <span key={it.slug} className="border border-secondary bg-cream px-2 py-0.5">
            {it.emoji} {it.name} ×{it.qty}
          </span>
        ))}
      </div>

      <div className="flex flex-wrap items-center justify-between gap-3 border-t-2 border-secondary pt-3">
        <p className="text-xs text-ink-soft">
          💳 {order.paymentMethod.toUpperCase()}
          {order.paymentMethod !== "cod" && (
            <span
              className={`ml-1.5 px-2 py-0.5 text-[9px] font-bold uppercase ${
                order.payment?.status === "paid"
                  ? "bg-mint text-bg border border-[#88ffbb]"
                  : "bg-gold-soft text-gold border border-gold"
              }`}
            >
              {order.payment?.status === "paid" ? "PAID" : "PENDING"}
            </span>
          )}{" "}
          ·{" "}
          <a href={`mailto:${order.email}`} className="text-blush hover:underline">
            {order.email}
          </a>{" "}
          · {order.phone}
        </p>
        <div className="flex items-center gap-1">
          {statusFlow.map((s) => (
            <button
              key={s}
              type="button"
              disabled={saving}
              onClick={() => updateStatus(s)}
              className={`squish border-2 px-2.5 py-1 text-[8px] font-bold uppercase disabled:opacity-50 ${
                status === s
                  ? "bg-blush border-blush-soft text-bg"
                  : "border-secondary bg-card text-ink hover:border-blush"
              }`}
              style={{ fontFamily: "var(--font-display)" }}
            >
              {s}
            </button>
          ))}
        </div>
      </div>
    </li>
  );
}
