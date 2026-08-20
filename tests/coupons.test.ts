import { describe, expect, it } from "vitest";
import { computeTotals, getCoupon } from "@/lib/coupons";

describe("getCoupon", () => {
  it("matches codes case-insensitively with trimmed whitespace", () => {
    expect(getCoupon("  welcome10 ")).toBeDefined();
    expect(getCoupon("CUTIE20")).toBeDefined();
    expect(getCoupon("freeship")).toBeDefined();
  });
  it("returns undefined for unknown codes", () => {
    expect(getCoupon("NOPE")).toBeUndefined();
    expect(getCoupon("")).toBeUndefined();
  });
});

describe("computeTotals", () => {
  it("applies no discount without a coupon", () => {
    expect(computeTotals(500, null, "Delhi")).toEqual({
      subtotal: 500,
      discount: 0,
      shipping: 49,
      total: 549,
    });
  });
  it("WELCOME10 gives 10% off", () => {
    expect(computeTotals(500, "WELCOME10", "Delhi")).toEqual({
      subtotal: 500,
      discount: 50,
      shipping: 49,
      total: 499,
    });
  });
  it("CUTIE20 only applies above the ₹999 minimum", () => {
    expect(computeTotals(800, "CUTIE20", "Delhi")).toEqual({
      subtotal: 800,
      discount: 0,
      shipping: 49,
      total: 849,
    });
    expect(computeTotals(1000, "CUTIE20", "Delhi")).toEqual({
      subtotal: 1000,
      discount: 200,
      shipping: 0,
      total: 800,
    });
  });
  it("FREESHIP waives shipping", () => {
    expect(computeTotals(200, "FREESHIP", "Delhi")).toEqual({
      subtotal: 200,
      discount: 0,
      shipping: 0,
      total: 200,
    });
  });
  it("respects the free-shipping-over-threshold rule", () => {
    expect(computeTotals(1200, null).shipping).toBe(0);
  });
});
