import { NextResponse } from "next/server";
import { requireAdmin } from "@/lib/auth";
import { loadPaymentSettings, savePaymentSettings } from "@/lib/payments-store";
import { maskSettings, mergeMasked, sanitizeSettings } from "@/lib/payments";

export const dynamic = "force-dynamic";

export async function GET() {
  if (!(await requireAdmin())) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }
  const settings = await loadPaymentSettings();
  return NextResponse.json(maskSettings(settings));
}

export async function PUT(request: Request) {
  if (!(await requireAdmin())) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }
  const body = await request.json().catch(() => null);
  const incoming = sanitizeSettings(body);
  const current = await loadPaymentSettings();
  const merged = mergeMasked(current, incoming);
  await savePaymentSettings(merged);
  return NextResponse.json(maskSettings(merged));
}
