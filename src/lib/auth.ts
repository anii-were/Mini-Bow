import { createHmac, timingSafeEqual } from "node:crypto";
import { cookies } from "next/headers";
import type { NextRequest } from "next/server";

export const SESSION_COOKIE = "mini_bow_session";
const SESSION_TTL_MS = 7 * 24 * 60 * 60 * 1000;

interface SessionPayload {
  exp: number;
  sub: string;
}

function signingSecret(): string {
  const configured = process.env.SESSION_SECRET;
  if (configured) return configured;
  const password = process.env.ADMIN_PASSWORD;
  if (password) return createHmac("sha256", "mini-bow-session").update(password).digest("hex");
  return "mini-bow-insecure-dev-secret";
}

function b64urlEncode(input: string): string {
  return Buffer.from(input, "utf8").toString("base64url");
}

function b64urlDecode(input: string): string {
  return Buffer.from(input, "base64url").toString("utf8");
}

export function authConfigured(): boolean {
  return typeof process.env.ADMIN_PASSWORD === "string" && process.env.ADMIN_PASSWORD.length >= 8;
}

export function adminEmail(): string {
  return process.env.ADMIN_EMAIL ?? "admin@minibow.in";
}

export function checkAdminPassword(input: string): boolean {
  const expected = process.env.ADMIN_PASSWORD ?? "";
  if (!expected) return false;
  const a = createHmac("sha256", "mini-bow-password").update(input).digest();
  const b = createHmac("sha256", "mini-bow-password").update(expected).digest();
  return a.length === b.length && timingSafeEqual(a, b);
}

export function signSession(sub: string): string {
  const payload: SessionPayload = { exp: Date.now() + SESSION_TTL_MS, sub };
  const data = b64urlEncode(JSON.stringify(payload));
  const sig = createHmac("sha256", signingSecret()).update(data).digest("base64url");
  return `${data}.${sig}`;
}

export function verifySession(token: string | undefined | null): boolean {
  if (!token) return false;
  const [data, sig] = token.split(".");
  if (!data || !sig) return false;
  const expected = createHmac("sha256", signingSecret()).update(data).digest("base64url");
  const a = Buffer.from(sig);
  const b = Buffer.from(expected);
  if (a.length !== b.length || !timingSafeEqual(a, b)) return false;
  try {
    const payload = JSON.parse(b64urlDecode(data)) as SessionPayload;
    return typeof payload.exp === "number" && payload.exp > Date.now();
  } catch {
    return false;
  }
}

export function isAuthedRequest(request: NextRequest): boolean {
  return verifySession(request.cookies.get(SESSION_COOKIE)?.value);
}

export async function requireAdmin(): Promise<boolean> {
  const store = await cookies();
  return verifySession(store.get(SESSION_COOKIE)?.value);
}
