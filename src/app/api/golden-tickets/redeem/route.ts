import { NextResponse } from "next/server";
import { requireAdmin } from "@/lib/auth";
import { connectDb } from "@/lib/db";
import { GoldenTicketModel, toGoldenTicket } from "@/lib/models/GoldenTicket";

export async function POST(request: Request) {
  if (!(await requireAdmin())) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }
  const conn = await connectDb();
  if (!conn) {
    return NextResponse.json({ error: "Database not connected" }, { status: 503 });
  }

  const body = await request.json().catch(() => null);
  const code = typeof body?.code === "string" ? body.code.trim().toUpperCase() : "";
  if (!/^MB-GT-\d+$/.test(code)) {
    return NextResponse.json({ error: "A valid ticket code like MB-GT-001 is required" }, { status: 400 });
  }
  const prize = typeof body?.prize === "string" && body.prize.trim() ? body.prize.trim() : null;
  const note = typeof body?.note === "string" ? body.note.trim() : "";

  const doc = await GoldenTicketModel.findOne({ code });
  if (!doc) {
    return NextResponse.json({ error: `Ticket ${code} not found` }, { status: 404 });
  }
  if (doc.status === "redeemed") {
    return NextResponse.json({ error: `Ticket ${code} has already been redeemed` }, { status: 400 });
  }

  doc.status = "redeemed";
  doc.prize = prize ?? doc.prize;
  doc.note = note;
  doc.redeemedAt = new Date();
  await doc.save();

  return NextResponse.json(
    toGoldenTicket(doc.toObject() as Parameters<typeof toGoldenTicket>[0])
  );
}
