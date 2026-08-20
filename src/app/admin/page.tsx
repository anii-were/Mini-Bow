import type { Metadata } from "next";
import AdminHeader from "@/components/admin/AdminHeader";
import ProductRow from "@/components/admin/ProductRow";
import Button from "@/components/ui/Button";
import { authConfigured } from "@/lib/auth";
import { connectDb } from "@/lib/db";
import { formatPrice } from "@/lib/format";
import { OrderModel, toAdminOrder } from "@/lib/models/Order";
import { ProductModel, toProduct } from "@/lib/models/Product";
import type { OrderStatus } from "@/lib/types";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Admin",
  description: "Manage Mini Bow products.",
  robots: { index: false, follow: false },
};

const orderStatusPill: Record<OrderStatus, string> = {
  placed: "bg-gold-soft text-pink-deep",
  packed: "bg-blush/40 text-pink-dark",
  shipped: "bg-mint/50 text-[#3d6b50]",
  delivered: "bg-grad-gold text-white",
};

export default async function AdminPage() {
  const conn = await connectDb();
  const authEnabled = authConfigured();

  const [productDocs, recentOrderDocs, allOrderDocs] = conn
    ? await Promise.all([
        ProductModel.find().sort({ createdAt: 1 }),
        OrderModel.find().sort({ createdAt: -1 }).limit(5),
        OrderModel.find().sort({ createdAt: -1 }).limit(500),
      ])
    : [[], [], []];

  const products = productDocs.map((doc) =>
    toProduct(doc.toObject() as Parameters<typeof toProduct>[0])
  );
  const recentOrders = recentOrderDocs.map((doc) =>
    toAdminOrder(doc.toObject() as Parameters<typeof toAdminOrder>[0])
  );
  const allOrders = allOrderDocs.map((doc) =>
    toAdminOrder(doc.toObject() as Parameters<typeof toAdminOrder>[0])
  );

  const orderCount = allOrders.length;
  const revenue = allOrders.reduce((sum, o) => sum + o.total, 0);
  const awaiting = allOrders.filter((o) => o.status === "placed" || o.status === "packed").length;

  return (
    <div className="mx-auto max-w-5xl px-4 py-12 sm:px-6 lg:px-8">
      <AdminHeader
        title={
          <>
            Admin <span className="text-gold">dashboard</span>
          </>
        }
        subtitle="A quick pulse on your shop — products, orders and fulfilment."
        actions={<Button href="/admin/new" variant="gold">+ New product</Button>}
      />

      {conn && (
        <div className="mb-8 grid grid-cols-2 gap-4 lg:grid-cols-4">
          <div className="rounded-[24px] border border-blush/40 bg-card p-5 shadow-card">
            <p className="font-display text-3xl font-semibold text-pink-deep">{products.length}</p>
            <p className="mt-1 text-xs font-bold uppercase tracking-widest text-ink-soft">Products</p>
          </div>
          <div className="rounded-[24px] border border-blush/40 bg-card p-5 shadow-card">
            <p className="font-display text-3xl font-semibold text-pink-deep">{orderCount}</p>
            <p className="mt-1 text-xs font-bold uppercase tracking-widest text-ink-soft">Orders</p>
          </div>
          <div className="rounded-[24px] border border-blush/40 bg-card p-5 shadow-card">
            <p className="font-display text-3xl font-semibold text-gold">{formatPrice(revenue)}</p>
            <p className="mt-1 text-xs font-bold uppercase tracking-widest text-ink-soft">Revenue</p>
          </div>
          <div className="rounded-[24px] border border-blush/40 bg-card p-5 shadow-card">
            <p className="font-display text-3xl font-semibold text-gold">{awaiting}</p>
            <p className="mt-1 text-xs font-bold uppercase tracking-widest text-ink-soft">Awaiting fulfilment</p>
          </div>
        </div>
      )}

      {!authEnabled && (
        <div className="dashed-card mb-8 rounded-3xl bg-white/70 p-6 text-sm text-ink">
          <p className="font-display text-base font-semibold text-pink-deep">🔓 Admin is wide open</p>
          <p className="mt-1">
            Set <code className="rounded bg-blush/40 px-1.5 py-0.5 text-pink-deep">ADMIN_PASSWORD</code> (and optionally{" "}
            <code className="rounded bg-blush/40 px-1.5 py-0.5 text-pink-deep">ADMIN_EMAIL</code>) in{" "}
            <code className="rounded bg-blush/40 px-1.5 py-0.5 text-pink-deep">.env.local</code> to protect the admin
            area and write APIs.
          </p>
        </div>
      )}

      {!conn && (
        <div className="dashed-card mb-8 rounded-3xl bg-white/70 p-6 text-sm text-ink">
          <p className="font-display text-base font-semibold text-pink-deep">💾 Database not connected</p>
          <p className="mt-1">
            Add <code className="rounded bg-blush/40 px-1.5 py-0.5 text-pink-deep">MONGODB_URI</code> to{" "}
            <code className="rounded bg-blush/40 px-1.5 py-0.5 text-pink-deep">.env.local</code>, restart the server,
            then run <code className="rounded bg-blush/40 px-1.5 py-0.5 text-pink-deep">npm run seed</code> to load the catalog.
          </p>
        </div>
      )}

      {conn && recentOrders.length > 0 && (
        <div className="mb-8 rounded-[28px] border border-blush/50 bg-card p-4 shadow-card sm:p-6">
          <div className="mb-4 flex items-center justify-between px-1">
            <h2 className="font-display text-xl font-semibold text-pink-deep">Recent orders</h2>
            <Button href="/admin/orders" variant="white" size="sm">View all →</Button>
          </div>
          <ul className="flex flex-col gap-2.5">
            {recentOrders.map((o) => (
              <li
                key={o.orderNumber}
                className="flex flex-wrap items-center gap-3 rounded-2xl border-2 border-blush/40 bg-white px-4 py-3"
              >
                <span className="font-display font-bold text-pink-deep">#{o.orderNumber}</span>
                <span className="min-w-0 flex-1 truncate text-sm font-semibold text-ink-soft">{o.customerName}</span>
                <span className={`rounded-full px-2.5 py-0.5 text-xs font-bold capitalize ${orderStatusPill[o.status]}`}>
                  {o.status}
                </span>
                <span className="font-display font-bold text-pink-deep">{formatPrice(o.total)}</span>
                <span className="hidden text-xs font-semibold text-ink-soft sm:inline">
                  {new Date(o.placedAt).toLocaleDateString("en-IN", {
                    day: "numeric",
                    month: "short",
                  })}
                </span>
              </li>
            ))}
          </ul>
        </div>
      )}

      {conn && products.length === 0 && (
        <div className="dashed-card mb-8 rounded-3xl bg-white/70 p-6 text-center">
          <p className="font-display text-lg font-semibold text-pink-deep">No products yet 🎀</p>
          <p className="mt-1 text-sm text-ink-soft">
            Add your first product below, or run{" "}
            <code className="rounded bg-blush/40 px-1.5 py-0.5 text-pink-deep">npm run seed</code> to load the starter catalog.
          </p>
        </div>
      )}

      {products.length > 0 && (
        <div className="rounded-[28px] border border-blush/50 bg-card p-4 shadow-card sm:p-6">
          <div className="mb-4 flex items-center justify-between px-1">
            <h2 className="font-display text-xl font-semibold text-pink-deep">Your products</h2>
            <span className="rounded-full border border-blush bg-white/70 px-3 py-1 text-xs font-bold text-ink-soft">
              {products.length} listed
            </span>
          </div>
          <ul className="flex flex-col gap-3">
            {products.map((p) => (
              <ProductRow key={p.id} product={p} />
            ))}
          </ul>
        </div>
      )}
    </div>
  );
}
