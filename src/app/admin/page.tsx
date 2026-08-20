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
  placed: "bg-gold text-bg border border-[#ffee55]",
  packed: "bg-blush text-bg border border-blush-soft",
  shipped: "bg-mint text-bg border border-[#88ffbb]",
  delivered: "bg-gold text-bg border border-[#ffee55]",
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
    <div className="mx-auto max-w-5xl px-4 py-8 sm:px-6 lg:px-8">
      <AdminHeader
        title={<>ADMIN <span className="text-gold">DASHBOARD</span></>}
        subtitle="A quick pulse on your shop — products, orders and fulfilment."
        actions={<Button href="/admin/new" variant="gold">+ NEW PRODUCT</Button>}
      />

      {conn && (
        <div className="mb-8 grid grid-cols-2 gap-3 lg:grid-cols-4">
          {[
            { label: "PRODUCTS", value: products.length, color: "text-ink" },
            { label: "ORDERS", value: orderCount, color: "text-ink" },
            { label: "REVENUE", value: formatPrice(revenue), color: "text-gold" },
            { label: "AWAITING", value: awaiting, color: "text-gold" },
          ].map((s) => (
            <div key={s.label} className="border-2 border-secondary bg-card p-4">
              <p className={`font-display text-lg font-bold ${s.color}`}>{s.value}</p>
              <p className="mt-1 text-[9px] font-bold uppercase tracking-widest text-ink-soft" style={{ fontFamily: "var(--font-display)" }}>
                {s.label}
              </p>
            </div>
          ))}
        </div>
      )}

      {!authEnabled && (
        <div className="dashed-card mb-8 border-2 border-gold bg-card p-4 text-sm text-ink">
          <p className="font-display text-[11px] text-gold">⚠ ADMIN IS WIDE OPEN</p>
          <p className="mt-1">
            Set <code className="bg-gold/20 px-1 text-gold">ADMIN_PASSWORD</code> in{" "}
            <code className="bg-gold/20 px-1 text-gold">.env.local</code> to protect the admin area.
          </p>
        </div>
      )}

      {!conn && (
        <div className="dashed-card mb-8 border-2 border-blush bg-card p-4 text-sm text-ink">
          <p className="font-display text-[11px] text-blush">⚠ DATABASE NOT CONNECTED</p>
          <p className="mt-1">
            Add <code className="bg-blush/20 px-1 text-blush">MONGODB_URI</code> to{" "}
            <code className="bg-blush/20 px-1 text-blush">.env.local</code> and restart.
          </p>
        </div>
      )}

      {conn && recentOrders.length > 0 && (
        <div className="mb-8 border-2 border-secondary bg-card p-4">
          <div className="mb-4 flex items-center justify-between px-1">
            <h2 className="font-display text-[11px] text-ink">RECENT ORDERS</h2>
            <Button href="/admin/orders" variant="white" size="sm">VIEW ALL →</Button>
          </div>
          <ul className="flex flex-col gap-2">
            {recentOrders.map((o) => (
              <li
                key={o.orderNumber}
                className="flex flex-wrap items-center gap-3 border-2 border-secondary bg-cream px-4 py-2.5"
              >
                <span className="font-display text-[10px] text-ink">#{o.orderNumber}</span>
                <span className="min-w-0 flex-1 truncate text-sm text-ink-soft">{o.customerName}</span>
                <span className={`px-2 py-0.5 text-[8px] font-bold uppercase ${orderStatusPill[o.status]}`}>
                  {o.status}
                </span>
                <span className="font-display text-[10px] font-bold text-gold">{formatPrice(o.total)}</span>
              </li>
            ))}
          </ul>
        </div>
      )}

      {conn && products.length === 0 && (
        <div className="dashed-card mb-8 border-2 border-blush bg-card p-6 text-center">
          <p className="font-display text-[11px] text-ink">NO PRODUCTS YET</p>
          <p className="mt-1 text-sm text-ink-soft">Add your first product or run npm run seed.</p>
        </div>
      )}

      {products.length > 0 && (
        <div className="border-2 border-secondary bg-card p-4">
          <div className="mb-4 flex items-center justify-between px-1">
            <h2 className="font-display text-[11px] text-ink">YOUR PRODUCTS</h2>
            <span className="border border-secondary bg-cream px-2 py-0.5 text-[9px] font-bold text-ink-soft">
              {products.length} LISTED
            </span>
          </div>
          <ul className="flex flex-col gap-2">
            {products.map((p) => (
              <ProductRow key={p.id} product={p} />
            ))}
          </ul>
        </div>
      )}
    </div>
  );
}
