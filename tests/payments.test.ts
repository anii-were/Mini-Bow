import { describe, expect, it } from "vitest";
import {
  defaultSettings,
  maskSettings,
  mergeMasked,
  sanitizeSettings,
  toPublicConfig,
} from "@/lib/payments";

const ALL_GATEWAYS = ["razorpay", "payu", "paytm", "gpay", "stripe"] as const;

describe("defaultSettings", () => {
  it("defaults to COD with all gateways disabled in test mode", () => {
    const s = defaultSettings();
    expect(s.defaultGateway).toBe("cod");
    for (const id of ALL_GATEWAYS) {
      expect(s.gateways[id].enabled).toBe(false);
      expect(s.gateways[id].mode).toBe("test");
      expect(s.gateways[id].fields).toEqual({});
    }
  });
});

describe("sanitizeSettings", () => {
  it("returns defaults for garbage input", () => {
    expect(sanitizeSettings(null)).toEqual(defaultSettings());
    expect(sanitizeSettings(42)).toEqual(defaultSettings());
    expect(sanitizeSettings("nope")).toEqual(defaultSettings());
  });
  it("keeps only valid fields, trims strings, ignores unknown keys", () => {
    const s = sanitizeSettings({
      defaultGateway: "razorpay",
      gateways: {
        razorpay: {
          enabled: true,
          mode: "live",
          fields: { keyId: " rzp_xyz ", keySecret: "secret", bogus: "nope" },
        },
      },
    });
    expect(s.defaultGateway).toBe("razorpay");
    expect(s.gateways.razorpay.enabled).toBe(true);
    expect(s.gateways.razorpay.mode).toBe("live");
    expect(s.gateways.razorpay.fields.keyId).toBe("rzp_xyz");
    expect(s.gateways.razorpay.fields.bogus).toBeUndefined();
  });
  it("ignores invalid default gateway and non-boolean flags", () => {
    expect(sanitizeSettings({ defaultGateway: "bogus" }).defaultGateway).toBe("cod");
    expect(sanitizeSettings({ gateways: { payu: { enabled: "yes" } } }).gateways.payu.enabled).toBe(false);
  });
});

describe("maskSettings / mergeMasked", () => {
  it("masks password fields only", () => {
    const s = defaultSettings();
    s.gateways.razorpay.fields.keyId = "rzp_abc";
    s.gateways.razorpay.fields.keySecret = "secret-1";
    const masked = maskSettings(s);
    expect(masked.gateways.razorpay.fields.keySecret).toBe("********");
    expect(masked.gateways.razorpay.fields.keyId).toBe("rzp_abc");
  });
  it("restores masked secrets from the current settings", () => {
    const current = defaultSettings();
    current.gateways.razorpay.fields.keySecret = "real-secret";
    const incoming = maskSettings(current);
    incoming.gateways.razorpay.fields.keyId = "rzp_new";
    const merged = mergeMasked(current, incoming);
    expect(merged.gateways.razorpay.fields.keySecret).toBe("real-secret");
    expect(merged.gateways.razorpay.fields.keyId).toBe("rzp_new");
  });
});

describe("toPublicConfig", () => {
  it("exposes only ids, flags, names and emoji — never secrets", () => {
    const s = sanitizeSettings({
      gateways: {
        razorpay: { enabled: true, fields: { keyId: "k", keySecret: "super-secret" } },
      },
    });
    const pub = toPublicConfig(s);
    expect(pub.gateways.find((g) => g.id === "razorpay")?.enabled).toBe(true);
    expect(JSON.stringify(pub)).not.toContain("secret");
  });
});
