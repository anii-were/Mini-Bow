import type { Metadata } from "next";
import AdminHeader from "@/components/admin/AdminHeader";
import OrderRow from "@/components/admin/OrderRow";
import { connectDb } from "@/lib/db";
import { OrderModel, toAdminOrder } from "@/lib/models/Order";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Orders",
  description: "Manage Mini Bow orders.",
  robots: { index: false, follow: false },
};

export default async function AdminOrdersPage() {
  const conn = await connectDb();
  const docs = conn ? await OrderModel.find().sort({ createdAt: -1 }).limit(100) : [];
  const orders = docs.map((doc) =>
    toAdminOrder(doc.toObject() as Parameters<typeof toAdminOrder>[0])
  );

  return (
    <div className="mx-auto max-w-5xl px-4 py-12 sm:px-6 lg:px-8">
      <AdminHeader
        title={
          <>
            Orders <span className="text-gold">queue</span>
          </>
        }
        subtitle="Track orders and move them from placed → packed → shipped → delivered."
        actions={
          <span className="rounded-full border border-blush bg-white/70 px-3 py-1.5 text-xs font-bold text-ink-soft">
            📦 {orders.length} orders
          </span>
        }
      />

      {!conn && (
        <div className="dashed-card mb-8 rounded-3xl bg-white/70 p-6 text-sm text-ink">
          <p className="font-display text-base font-semibold text-pink-deep">💾 Database not connected</p>
          <p className="mt-1">
            Add <code className="rounded bg-blush/40 px-1.5 py-0.5 text-pink-deep">MONGODB_URI</code> to{" "}
            <code className="rounded bg-blush/40 px-1.5 py-0.5 text-pink-deep">.env.local</code> to see live orders.
          </p>
        </div>
      )}

      {conn && orders.length === 0 && (
        <div className="dashed-card rounded-3xl bg-white/70 p-6 text-center">
          <p className="font-display text-lg font-semibold text-pink-deep">No orders yet 🎀</p>
          <p className="mt-1 text-sm text-ink-soft">Orders will appear here once customers check out.</p>
        </div>
      )}

      {orders.length > 0 && (
        <ul className="flex flex-col gap-4">
          {orders.map((o) => (
            <OrderRow key={o.orderNumber} order={o} />
          ))}
        </ul>
      )}
    </div>
  );
}
