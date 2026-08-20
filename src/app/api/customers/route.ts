import { NextResponse } from "next/server";
import { requireAdmin } from "@/lib/auth";
import { connectDb } from "@/lib/db";
import { CustomerModel, toCustomer } from "@/lib/models/Customer";

export async function GET() {
  if (!(await requireAdmin())) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }
  const conn = await connectDb();
  if (!conn) {
    return NextResponse.json({ error: "Database not connected" }, { status: 503 });
  }
  const docs = await CustomerModel.find().sort({ createdAt: -1 });
  return NextResponse.json(
    docs.map((doc) => toCustomer(doc.toObject() as Parameters<typeof toCustomer>[0]))
  );
}
