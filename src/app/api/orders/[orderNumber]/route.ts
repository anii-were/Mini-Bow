import { NextResponse } from "next/server";
import { requireAdmin } from "@/lib/auth";
import { connectDb } from "@/lib/db";
import { ORDER_STATUSES, OrderModel, toOrderSummary } from "@/lib/models/Order";

export async function GET(
  _request: Request,
  { params }: { params: Promise<{ orderNumber: string }> }
) {
  const { orderNumber } = await params;
  const conn = await connectDb();
  if (!conn) {
    return NextResponse.json({ error: "Database not connected" }, { status: 503 });
  }
  const doc = await OrderModel.findOne({
    orderNumber: orderNumber.trim().toUpperCase(),
  });
  if (!doc) {
    return NextResponse.json({ error: "Order not found" }, { status: 404 });
  }
  return NextResponse.json(
    toOrderSummary(doc.toObject() as Parameters<typeof toOrderSummary>[0])
  );
}

export async function PATCH(
  request: Request,
  { params }: { params: Promise<{ orderNumber: string }> }
) {
  if (!(await requireAdmin())) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }
  const { orderNumber } = await params;
  const body = await request.json().catch(() => null);
  const status = typeof body?.status === "string" ? body.status : "";
  if (!ORDER_STATUSES.includes(status as (typeof ORDER_STATUSES)[number])) {
    return NextResponse.json({ error: "Invalid status" }, { status: 400 });
  }
  const conn = await connectDb();
  if (!conn) {
    return NextResponse.json({ error: "Database not connected" }, { status: 503 });
  }
  const doc = await OrderModel.findOneAndUpdate(
    { orderNumber: orderNumber.trim().toUpperCase() },
    { status },
    { new: true }
  );
  if (!doc) {
    return NextResponse.json({ error: "Order not found" }, { status: 404 });
  }
  return NextResponse.json(
    toOrderSummary(doc.toObject() as Parameters<typeof toOrderSummary>[0])
  );
}
