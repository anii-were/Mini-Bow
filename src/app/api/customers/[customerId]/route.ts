import { NextResponse } from "next/server";
import { connectDb } from "@/lib/db";
import { CustomerModel } from "@/lib/models/Customer";
import { PASSPORT_SIZE } from "@/lib/rewards";

export async function GET(
  _request: Request,
  { params }: { params: Promise<{ customerId: string }> }
) {
  const { customerId } = await params;
  const clean = customerId.trim().toUpperCase();
  if (!/^MB\d+$/.test(clean)) {
    return NextResponse.json({ found: false }, { status: 200 });
  }
  const conn = await connectDb();
  if (!conn) {
    return NextResponse.json({ error: "Database not connected" }, { status: 503 });
  }
  const doc = await CustomerModel.findOne({ customerId: clean });
  if (!doc) {
    return NextResponse.json({ found: false }, { status: 200 });
  }
  return NextResponse.json({
    found: true,
    customerId: doc.customerId,
    name: doc.name,
    stamps: doc.stamps,
    passportSize: PASSPORT_SIZE,
    passportActive: doc.passportActive,
  });
}
