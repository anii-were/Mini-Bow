export type GatewayId = "razorpay" | "payu" | "paytm" | "gpay" | "stripe";

export type GatewayMode = "test" | "live";

export interface GatewayFieldDef {
  key: string;
  label: string;
  type: "text" | "password" | "select";
  options?: { value: string; label: string }[];
  placeholder?: string;
  help?: string;
  required?: boolean;
}

export interface GatewayDef {
  id: GatewayId;
  name: string;
  emoji: string;
  blurb: string;
  docs: string;
  fields: GatewayFieldDef[];
}

export interface GatewayConfig {
  enabled: boolean;
  mode: GatewayMode;
  fields: Record<string, string>;
}

export interface PaymentSettings {
  defaultGateway: GatewayId | "cod";
  gateways: Record<GatewayId, GatewayConfig>;
}

export const GATEWAY_ORDER: GatewayId[] = ["razorpay", "payu", "paytm", "gpay", "stripe"];

export const GATEWAYS: GatewayDef[] = [
  {
    id: "razorpay",
    name: "Razorpay",
    emoji: "💳",
    blurb: "Embedded checkout for UPI, cards & netbanking. The easiest all-in-one for India.",
    docs: "Dashboard → Settings → API Keys",
    fields: [
      { key: "keyId", label: "Key ID", type: "text", placeholder: "rzp_live_…", required: true },
      { key: "keySecret", label: "Key Secret", type: "password", placeholder: "Leave blank to keep current", help: "Shown once in the dashboard; regenerate if lost." },
      { key: "webhookSecret", label: "Webhook Secret", type: "password", placeholder: "Optional", help: "Only needed if you enable payment.captured webhooks." },
    ],
  },
  {
    id: "payu",
    name: "PayU",
    emoji: "🅤",
    blurb: "Hosted payment page redirect with SHA-512 hash verification. Great for standard checkout.",
    docs: "Dashboard → Payment Gateway → Web Integration → Key Salt Details",
    fields: [
      { key: "merchantKey", label: "Merchant Key", type: "text", placeholder: "Key from PayU dashboard", required: true },
      { key: "salt", label: "Salt", type: "password", placeholder: "Leave blank to keep current", required: true },
      { key: "merchantId", label: "Merchant ID", type: "text", placeholder: "Optional", help: "Used for server-side payment verification." },
    ],
  },
  {
    id: "paytm",
    name: "Paytm",
    emoji: "🏦",
    blurb: "Paytm Payment Gateway (PPSL). Payment Page v2 with checksum verification.",
    docs: "dashboard.paytmpayments.com → Keys (staging + production)",
    fields: [
      { key: "merchantId", label: "Merchant ID (MID)", type: "text", placeholder: "MID from dashboard", required: true },
      { key: "merchantKey", label: "Merchant Key", type: "password", placeholder: "Leave blank to keep current", required: true },
      { key: "websiteName", label: "Website Name", type: "text", placeholder: "e.g. WEBSTAGING or your site name", help: "Often WEBSTAGING in test, your registered site in live." },
    ],
  },
  {
    id: "gpay",
    name: "Google Pay",
    emoji: "📱",
    blurb: "UPI intent / QR via your merchant VPA. Usually supplied by your aggregator (Razorpay/PayU/Paytm).",
    docs: "Get a merchant VPA from your PSP/acquirer, or enable UPI inside an aggregator.",
    fields: [
      { key: "merchantVpa", label: "Merchant VPA", type: "text", placeholder: "merchant@psp", required: true },
      { key: "merchantName", label: "Payee Name", type: "text", placeholder: "Mini Bow", required: true },
      { key: "mcc", label: "MCC", type: "text", placeholder: "4-digit merchant category code", help: "E.g. 5815 for digital goods." },
    ],
  },
  {
    id: "stripe",
    name: "Stripe",
    emoji: "🌐",
    blurb: "Hosted Checkout page. Mainly for international customers — invite-only for new Indian merchants.",
    docs: "Dashboard → API keys (pk_… / sk_…) and webhook signing secret (whsec_…)",
    fields: [
      { key: "publishableKey", label: "Publishable Key", type: "text", placeholder: "pk_live_…", required: true },
      { key: "secretKey", label: "Secret Key", type: "password", placeholder: "Leave blank to keep current", required: true },
      { key: "webhookSecret", label: "Webhook Signing Secret", type: "password", placeholder: "Optional", help: "Used to verify checkout.session.completed webhooks." },
    ],
  },
];

const MASK = "********";

export function gatewayDef(id: GatewayId): GatewayDef {
  return GATEWAYS.find((g) => g.id === id) as GatewayDef;
}

export function defaultSettings(): PaymentSettings {
  const gateways = {} as Record<GatewayId, GatewayConfig>;
  for (const id of GATEWAY_ORDER) {
    gateways[id] = { enabled: false, mode: "test", fields: {} };
  }
  return { defaultGateway: "cod", gateways };
}

function isRecord(v: unknown): v is Record<string, unknown> {
  return typeof v === "object" && v !== null;
}

export function sanitizeSettings(input: unknown): PaymentSettings {
  const base = defaultSettings();
  if (!isRecord(input)) return base;
  const def = input.defaultGateway;
  if (typeof def === "string" && (GATEWAY_ORDER.includes(def as GatewayId) || def === "cod")) {
    base.defaultGateway = def as GatewayId | "cod";
  }
  if (isRecord(input.gateways)) {
    for (const id of GATEWAY_ORDER) {
      const raw = input.gateways[id];
      if (!isRecord(raw)) continue;
      const cfg = base.gateways[id];
      if (typeof raw.enabled === "boolean") cfg.enabled = raw.enabled;
      if (raw.mode === "test" || raw.mode === "live") cfg.mode = raw.mode;
      if (isRecord(raw.fields)) {
        for (const field of gatewayDef(id).fields) {
          const val = raw.fields[field.key];
          if (typeof val === "string" && val.trim() !== "") cfg.fields[field.key] = val.trim();
        }
      }
    }
  }
  return base;
}

export function maskSettings(settings: PaymentSettings): PaymentSettings {
  const copy = structuredClone(settings);
  for (const id of GATEWAY_ORDER) {
    const cfg = copy.gateways[id];
    for (const field of gatewayDef(id).fields) {
      if (field.type === "password" && cfg.fields[field.key]) {
        cfg.fields[field.key] = MASK;
      }
    }
  }
  return copy;
}

export function mergeMasked(
  current: PaymentSettings,
  incoming: PaymentSettings
): PaymentSettings {
  const merged = structuredClone(incoming);
  for (const id of GATEWAY_ORDER) {
    const cur = current.gateways[id];
    const inc = merged.gateways[id];
    for (const field of gatewayDef(id).fields) {
      if (field.type === "password" && inc.fields[field.key] === MASK) {
        inc.fields[field.key] = cur.fields[field.key] ?? "";
      }
    }
  }
  return merged;
}

export interface PublicPaymentConfig {
  defaultGateway: GatewayId | "cod";
  gateways: { id: GatewayId; enabled: boolean; name: string; emoji: string }[];
}

export function toPublicConfig(settings: PaymentSettings): PublicPaymentConfig {
  return {
    defaultGateway: settings.defaultGateway,
    gateways: GATEWAY_ORDER.map((id) => ({
      id,
      enabled: settings.gateways[id].enabled,
      name: gatewayDef(id).name,
      emoji: gatewayDef(id).emoji,
    })),
  };
}
