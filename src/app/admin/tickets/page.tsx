import type { Metadata } from "next";
import AdminHeader from "@/components/admin/AdminHeader";
import GoldenTicketAdmin from "@/components/admin/GoldenTicketAdmin";
import { connectDb } from "@/lib/db";
import { GoldenTicketModel, toGoldenTicket } from "@/lib/models/GoldenTicket";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Golden tickets",
  description: "Manage Mini Bow Golden Tickets.",
  robots: { index: false, follow: false },
};

export default async function AdminTicketsPage() {
  const conn = await connectDb();
  const docs = conn ? await GoldenTicketModel.find().sort({ createdAt: -1 }).limit(100) : [];
  const tickets = docs.map((doc) =>
    toGoldenTicket(doc.toObject() as Parameters<typeof toGoldenTicket>[0])
  );
  const stats = {
    total: tickets.length,
    valid: tickets.filter((t) => t.status === "valid").length,
    redeemed: tickets.filter((t) => t.status === "redeemed").length,
  };

  return (
    <div className="mx-auto max-w-5xl px-4 py-12 sm:px-6 lg:px-8">
      <AdminHeader
        title={
          <>
            Golden <span className="text-gold">tickets</span>
          </>
        }
        subtitle="Create Golden Tickets, hide them in orders, and redeem them when customers win."
      />

      {!conn && (
        <div className="dashed-card mb-8 border-2 border-secondary bg-card p-6 text-sm text-ink">
          <p className="font-display text-[11px] font-semibold text-blush">💾 Database not connected</p>
          <p className="mt-1">
            Add <code className="rounded-none border border-blush bg-blush/20 px-1.5 py-0.5 text-blush">MONGODB_URI</code> to{" "}
            <code className="rounded-none border border-blush bg-blush/20 px-1.5 py-0.5 text-blush">.env.local</code> to manage tickets.
          </p>
        </div>
      )}

      <GoldenTicketAdmin tickets={tickets} stats={stats} />
    </div>
  );
}
