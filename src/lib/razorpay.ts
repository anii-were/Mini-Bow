import { createHmac, timingSafeEqual } from "node:crypto";
import { loadPaymentSettings } from "@/lib/payments-store";

export interface RazorpayConfig {
  keyId: string;
  keySecret: string;
  webhookSecret: string | null;
}

export async function loadRazorpayConfig(): Promise<RazorpayConfig | null> {
  const settings = await loadPaymentSettings();
  const cfg = settings.gateways.razorpay;
  if (!cfg.enabled) return null;
  const keyId = cfg.fields.keyId ?? "";
  const keySecret = cfg.fields.keySecret ?? "";
  if (!keyId || !keySecret) return null;
  return {
    keyId,
    keySecret,
    webhookSecret: cfg.fields.webhookSecret ?? null,
  };
}

export interface RazorpayOrderInput {
  amountPaise: number;
  currency: string;
  receipt: string;
  notes?: Record<string, string | number>;
}

export interface RazorpayOrder {
  id: string;
  amountPaise: number;
  currency: string;
}

export class RazorpayError extends Error {
  constructor(
    message: string,
    public readonly status: number
  ) {
    super(message);
  }
}

export async function createRazorpayOrder(
  config: RazorpayConfig,
  input: RazorpayOrderInput
): Promise<RazorpayOrder> {
  const auth = Buffer.from(`${config.keyId}:${config.keySecret}`).toString("base64");
  let res: Response;
  try {
    res = await fetch("https://api.razorpay.com/v1/orders", {
      method: "POST",
      headers: {
        Authorization: `Basic ${auth}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        amount: input.amountPaise,
        currency: input.currency,
        receipt: input.receipt,
        notes: input.notes ?? {},
      }),
      cache: "no-store",
    });
  } catch {
    throw new RazorpayError("Could not reach the payment provider. Please try again.", 502);
  }

  const data = (await res.json().catch(() => null)) as {
    id?: string;
    amount?: number;
    currency?: string;
    error?: { description?: string; reason?: string };
  } | null;

  if (!res.ok || !data?.id) {
    const detail = data?.error?.description ?? data?.error?.reason ?? "Payment provider error";
    throw new RazorpayError(`Payment could not be started (${detail}). Try COD instead.`, 502);
  }

  return {
    id: data.id,
    amountPaise: data.amount ?? input.amountPaise,
    currency: data.currency ?? input.currency,
  };
}

export function verifyRazorpaySignature(
  input: { orderId: string; paymentId: string; signature: string },
  secret: string
): boolean {
  const expected = createHmac("sha256", secret)
    .update(`${input.orderId}|${input.paymentId}`)
    .digest("base64");
  const a = Buffer.from(input.signature, "base64");
  const b = Buffer.from(expected, "base64");
  return a.length === b.length && timingSafeEqual(a, b);
}
