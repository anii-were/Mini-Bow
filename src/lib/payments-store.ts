import { promises as fs } from "node:fs";
import path from "node:path";
import { defaultSettings, sanitizeSettings, type PaymentSettings } from "@/lib/payments";

const SETTINGS_FILE = path.join(process.cwd(), "data", "payment-settings.json");

export async function loadPaymentSettings(): Promise<PaymentSettings> {
  try {
    const raw = await fs.readFile(SETTINGS_FILE, "utf8");
    return sanitizeSettings(JSON.parse(raw));
  } catch {
    return defaultSettings();
  }
}

export async function savePaymentSettings(settings: PaymentSettings): Promise<void> {
  await fs.mkdir(path.dirname(SETTINGS_FILE), { recursive: true });
  await fs.writeFile(SETTINGS_FILE, JSON.stringify(settings, null, 2), "utf8");
}
