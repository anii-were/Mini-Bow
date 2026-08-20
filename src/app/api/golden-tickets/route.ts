import { NextResponse } from "next/server";
import { requireAdmin } from "@/lib/auth";
import { connectDb } from "@/lib/db";
import { createTicketCode, GoldenTicketModel, toGoldenTicket } from "@/lib/models/GoldenTicket";

export async function GET() {
  if (!(await requireAdmin())) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }
  const conn = await connectDb();
  if (!conn) {
    return NextResponse.json({ error: "Database not connected" }, { status: 503 });
  }
  const docs = await GoldenTicketModel.find().sort({ createdAt: -1 });
  const tickets = docs.map((doc) =>
    toGoldenTicket(doc.toObject() as Parameters<typeof toGoldenTicket>[0])
  );
  return NextResponse.json({
    tickets,
    stats: {
      total: tickets.length,
      valid: tickets.filter((t) => t.status === "valid").length,
      redeemed: tickets.filter((t) => t.status === "redeemed").length,
    },
  });
}

export async function POST(request: Request) {
  if (!(await requireAdmin())) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }
  const conn = await connectDb();
  if (!conn) {
    return NextResponse.json({ error: "Database not connected" }, { status: 503 });
  }

  const body = await request.json().catch(() => null);
  const count = Math.min(100, Math.max(1, Math.round(Number(body?.count) || 1)));
  const prize = typeof body?.prize === "string" && body.prize.trim() ? body.prize.trim() : null;

  const created = [];
  for (let i = 0; i < count; i++) {
    const code = await createTicketCode();
    const doc = await GoldenTicketModel.create({ code, prize });
    created.push(toGoldenTicket(doc.toObject() as Parameters<typeof toGoldenTicket>[0]));
  }

  return NextResponse.json({ tickets: created }, { status: 201 });
}
