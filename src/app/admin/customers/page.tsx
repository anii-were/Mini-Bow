import type { Metadata } from "next";
import AdminHeader from "@/components/admin/AdminHeader";
import { connectDb } from "@/lib/db";
import { CustomerModel, toCustomer } from "@/lib/models/Customer";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Customers",
  description: "Mini Bow passport customers.",
  robots: { index: false, follow: false },
};

export default async function AdminCustomersPage() {
  const conn = await connectDb();
  const docs = conn ? await CustomerModel.find().sort({ createdAt: -1 }).limit(200) : [];
  const customers = docs.map((doc) =>
    toCustomer(doc.toObject() as Parameters<typeof toCustomer>[0])
  );
  const passportHolders = customers.filter((c) => c.passportActive).length;

  return (
    <div className="mx-auto max-w-5xl px-4 py-12 sm:px-6 lg:px-8">
      <AdminHeader
        title={
          <>
            Customers <span className="text-gold">passport</span>
          </>
        }
        subtitle="Every shopper with a Mini Bow Passport, their stamps and rewards progress."
      />

      {!conn && (
        <div className="dashed-card mb-8 rounded-3xl bg-white/70 p-6 text-sm text-ink">
          <p className="font-display text-base font-semibold text-pink-deep">💾 Database not connected</p>
          <p className="mt-1">
            Add <code className="rounded bg-blush/40 px-1.5 py-0.5 text-pink-deep">MONGODB_URI</code> to{" "}
            <code className="rounded bg-blush/40 px-1.5 py-0.5 text-pink-deep">.env.local</code> to see customers.
          </p>
        </div>
      )}

      {conn && (
        <div className="mb-8 flex flex-wrap gap-4">
          <div className="rounded-[24px] border border-blush/40 bg-card px-6 py-4 shadow-card">
            <p className="font-display text-3xl font-semibold text-pink-deep">{customers.length}</p>
            <p className="text-xs font-bold uppercase tracking-widest text-ink-soft">Total customers</p>
          </div>
          <div className="rounded-[24px] border border-blush/40 bg-card px-6 py-4 shadow-card">
            <p className="font-display text-3xl font-semibold text-gold">{passportHolders}</p>
            <p className="text-xs font-bold uppercase tracking-widest text-ink-soft">Passport holders</p>
          </div>
        </div>
      )}

      {conn && customers.length === 0 && (
        <div className="dashed-card rounded-3xl bg-white/70 p-6 text-center">
          <p className="font-display text-lg font-semibold text-pink-deep">No customers yet 🎀</p>
          <p className="mt-1 text-sm text-ink-soft">Customers appear here after their first checkout.</p>
        </div>
      )}

      {customers.length > 0 && (
        <div className="rounded-[28px] border border-blush/50 bg-card p-4 shadow-card sm:p-6">
          <div className="mb-4 flex items-center justify-between px-1">
            <h2 className="font-display text-xl font-semibold text-pink-deep">Passport holders</h2>
            <span className="rounded-full border border-blush bg-white/70 px-3 py-1 text-xs font-bold text-ink-soft">
              🛂 {customers.length} total
            </span>
          </div>
          <ul className="flex flex-col gap-3">
            {customers.map((c) => (
              <li key={c.customerId} className="flex flex-wrap items-center gap-3 rounded-3xl border-2 border-blush/40 bg-white px-4 py-3">
                <span
                  className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl text-xl shadow-sticker ${
                    c.passportActive ? "bg-grad-gold" : "bg-blush/40"
                  }`}
                >
                  {c.passportActive ? "🛂" : "🫧"}
                </span>
                <div className="min-w-0 flex-1">
                  <p className="truncate font-display font-semibold text-pink-deep">{c.name}</p>
                  <p className="truncate text-xs font-semibold text-ink-soft">
                    {c.customerId} · {c.whatsapp} · {c.email}
                  </p>
                </div>
                <div className="flex items-center gap-4 text-sm font-bold text-ink">
                  <span title="Stamps">⭐ {c.stamps}</span>
                  <span className="text-gold" title="Orders">🛍️ {c.ordersCount}</span>
                </div>
                <div className="flex flex-wrap gap-1">
                  {Array.from({ length: Math.min(c.stamps, 20) }).map((_, i) => (
                    <span key={i} className="h-2.5 w-2.5 rounded-full bg-grad-gold shadow-sticker" />
                  ))}
                </div>
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
}
