"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { useStore } from "@/lib/store";
import type { GoldenTicket } from "@/lib/types";

export default function GoldenTicketAdmin({
  tickets: initial,
  stats,
}: {
  tickets: GoldenTicket[];
  stats: { total: number; valid: number; redeemed: number };
}) {
  const router = useRouter();
  const { pushToast } = useStore();
  const [tickets, setTickets] = useState<GoldenTicket[]>(initial);
  const [count, setCount] = useState("5");
  const [prize, setPrize] = useState("");
  const [redeemCode, setRedeemCode] = useState("");
  const [redeemPrize, setRedeemPrize] = useState("");
  const [busy, setBusy] = useState(false);

  async function generate(e: React.FormEvent) {
    e.preventDefault();
    setBusy(true);
    try {
      const res = await fetch("/api/golden-tickets", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ count: Number(count), prize: prize || null }),
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok) throw new Error(data.error ?? "Could not generate tickets");
      setTickets((t) => [...data.tickets, ...t]);
      setPrize("");
      pushToast(`${data.tickets.length} ticket(s) generated`, "⭐");
      router.refresh();
    } catch (err) {
      pushToast(err instanceof Error ? err.message : "Generation failed", "😵");
    } finally {
      setBusy(false);
    }
  }

  async function redeem(e: React.FormEvent) {
    e.preventDefault();
    setBusy(true);
    try {
      const res = await fetch("/api/golden-tickets/redeem", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ code: redeemCode, prize: redeemPrize || null }),
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok) throw new Error(data.error ?? "Could not redeem ticket");
      setTickets((ts) => ts.map((t) => (t.code === data.code ? data : t)));
      setRedeemCode("");
      setRedeemPrize("");
      pushToast(`${data.code} redeemed 🎉`, "⭐");
    } catch (err) {
      pushToast(err instanceof Error ? err.message : "Redemption failed", "😵");
    } finally {
      setBusy(false);
    }
  }

  return (
    <div className="flex flex-col gap-8">
      {/* stats */}
      <div className="grid gap-4 sm:grid-cols-3">
        {[
          { label: "Total", value: stats.total, emoji: "🎟️", cls: "border-blush bg-blush/20" },
          { label: "Valid", value: stats.valid, emoji: "✅", cls: "border-[#55ff99] bg-[#55ff99]/20" },
          { label: "Redeemed", value: stats.redeemed, emoji: "🏆", cls: "border-gold bg-gold/20" },
        ].map((s) => (
          <div key={s.label} className="border-2 border-secondary bg-card p-5">
            <div className={`flex h-8 w-8 items-center justify-center border-2 text-xl ${s.cls}`}>
              {s.emoji}
            </div>
            <p className="mt-3 font-display text-[13px] font-semibold text-blush">{s.value}</p>
            <p className="text-[9px] font-bold uppercase tracking-widest text-ink-soft">{s.label}</p>
          </div>
        ))}
      </div>

      {/* generate + redeem */}
      <div className="grid gap-6 lg:grid-cols-2">
        <form onSubmit={generate} className="border-2 border-secondary bg-card p-6">
          <h2 className="font-display text-[11px] font-semibold text-blush">Generate tickets ⭐</h2>
          <p className="mt-1 text-xs font-semibold text-ink-soft">
            Create Golden Tickets to hide in customer orders.
          </p>
          <div className="mt-4 flex flex-col gap-3 sm:flex-row">
            <input
              type="number"
              min={1}
              max={100}
              value={count}
              onChange={(e) => setCount(e.target.value)}
              className="pixel-input h-12 w-full sm:w-28"
            />
            <input
              value={prize}
              onChange={(e) => setPrize(e.target.value)}
              placeholder="Prize (optional)"
              className="pixel-input h-12 flex-1"
            />
          </div>
          <button
            type="submit"
            disabled={busy}
            className="pixel-btn mt-4 w-full"
          >
            {busy ? "Working… ⭐" : "Generate"}
          </button>
        </form>

        <form onSubmit={redeem} className="border-2 border-secondary bg-card p-6">
          <h2 className="font-display text-[11px] font-semibold text-blush">Redeem a ticket 🏆</h2>
          <p className="mt-1 text-xs font-semibold text-ink-soft">
            Mark a customer&apos;s Golden Ticket code as won.
          </p>
          <div className="mt-4 flex flex-col gap-3">
            <input
              value={redeemCode}
              onChange={(e) => setRedeemCode(e.target.value)}
              placeholder="MB-GT-001"
              className="pixel-input h-12"
            />
            <input
              value={redeemPrize}
              onChange={(e) => setRedeemPrize(e.target.value)}
              placeholder="Prize (optional)"
              className="pixel-input h-12"
            />
          </div>
          <button
            type="submit"
            disabled={busy}
            className="pixel-btn mt-4 w-full"
          >
            {busy ? "Working… 🏆" : "Redeem"}
          </button>
        </form>
      </div>

      {/* list */}
      <div className="border-2 border-secondary bg-cream p-4 sm:p-6">
        <h2 className="font-display text-[11px] font-semibold text-blush">All tickets</h2>
        {tickets.length === 0 ? (
          <p className="mt-3 text-sm font-semibold text-ink-soft">No tickets yet — generate your first batch above.</p>
        ) : (
          <ul className="mt-4 flex flex-col gap-2.5">
            {tickets.map((t) => (
              <li
                key={t.code}
                className={`flex flex-wrap items-center gap-3 border-2 px-4 py-3 ${
                  t.status === "valid" ? "border-gold bg-gold/10" : "border-secondary bg-card"
                }`}
              >
                <span className="font-display text-[10px] font-bold text-blush">{t.code}</span>
                <span className={`border-2 px-2 py-0.5 text-[9px] font-bold uppercase ${t.status === "valid" ? "border-gold bg-gold text-bg" : "border-secondary bg-card text-ink"}`}>
                  {t.status}
                </span>
                {t.prize && <span className="text-xs font-bold text-ink-soft">Prize: {t.prize}</span>}
                {t.orderNumber && <span className="text-xs font-bold text-ink-soft">Order: {t.orderNumber}</span>}
                {t.redeemedAt && (
                  <span className="ml-auto text-xs font-semibold text-ink-soft">
                    {new Date(t.redeemedAt).toLocaleDateString("en-IN")}
                  </span>
                )}
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  );
}
