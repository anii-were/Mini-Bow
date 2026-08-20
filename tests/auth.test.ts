import { createHmac } from "node:crypto";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

vi.mock("next/headers", () => ({
  cookies: vi.fn(),
}));

import {
  adminEmail,
  authConfigured,
  checkAdminPassword,
  signSession,
  verifySession,
} from "@/lib/auth";

const SECRET = "test-session-secret";
const PASSWORD = "supersecretpw";

beforeEach(() => {
  process.env.SESSION_SECRET = SECRET;
  process.env.ADMIN_PASSWORD = PASSWORD;
});
afterEach(() => {
  delete process.env.SESSION_SECRET;
  delete process.env.ADMIN_PASSWORD;
});

describe("checkAdminPassword", () => {
  it("accepts the configured password and rejects wrong ones", () => {
    expect(checkAdminPassword(PASSWORD)).toBe(true);
    expect(checkAdminPassword("wrong")).toBe(false);
  });
  it("returns false when no password is configured", () => {
    delete process.env.ADMIN_PASSWORD;
    expect(checkAdminPassword(PASSWORD)).toBe(false);
  });
});

describe("authConfigured", () => {
  it("is true with a long-enough admin password", () => {
    expect(authConfigured()).toBe(true);
  });
  it("is false with a short or missing password", () => {
    process.env.ADMIN_PASSWORD = "short";
    expect(authConfigured()).toBe(false);
    delete process.env.ADMIN_PASSWORD;
    expect(authConfigured()).toBe(false);
  });
});

describe("signSession / verifySession", () => {
  it("round-trips a freshly signed token", () => {
    expect(verifySession(signSession("admin"))).toBe(true);
  });
  it("rejects tampered tokens", () => {
    const token = signSession("admin");
    const [data, sig] = token.split(".");
    expect(verifySession(`${data}x.${sig}`)).toBe(false);
    expect(verifySession(`${data}.${sig}x`)).toBe(false);
  });
  it("rejects empty, malformed and non-JSON tokens", () => {
    expect(verifySession(null)).toBe(false);
    expect(verifySession(undefined)).toBe(false);
    expect(verifySession("")).toBe(false);
    expect(verifySession("a.b.c")).toBe(false);
    expect(verifySession("no-dots")).toBe(false);
  });
  it("rejects expired tokens", () => {
    const expired = { exp: Date.now() - 1000, sub: "admin" };
    const data = Buffer.from(JSON.stringify(expired), "utf8").toString("base64url");
    const sig = createHmac("sha256", SECRET).update(data).digest("base64url");
    expect(verifySession(`${data}.${sig}`)).toBe(false);
  });
});

describe("adminEmail", () => {
  it("falls back to the default email when unset", () => {
    expect(adminEmail()).toBe("admin@minibow.in");
  });
});
