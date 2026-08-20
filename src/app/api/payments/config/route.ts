import { NextResponse } from "next/server";
import { loadPaymentSettings } from "@/lib/payments-store";
import { toPublicConfig } from "@/lib/payments";

export const dynamic = "force-dynamic";

export async function GET() {
  const settings = await loadPaymentSettings();
  return NextResponse.json(toPublicConfig(settings));
}
