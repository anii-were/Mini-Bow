import { describe, expect, it } from "vitest";
import {
  DEFAULT_SHIPPING_CHARGE,
  estimateShipping,
  normalizeState,
  zoneForState,
} from "@/lib/shipping";

describe("normalizeState", () => {
  it("lowercases, strips dots and collapses whitespace", () => {
    expect(normalizeState("  New Delhi ")).toBe("delhi");
    expect(normalizeState("Tamil Nadu")).toBe("tamil nadu");
    expect(normalizeState("Andaman & Nicobar Islands")).toBe("andaman & nicobar islands");
  });
  it("maps common aliases", () => {
    expect(normalizeState("UP")).toBe("uttar pradesh");
    expect(normalizeState("J&K")).toBe("jammu & kashmir");
    expect(normalizeState("TN")).toBe("tamil nadu");
    expect(normalizeState("MP")).toBe("madhya pradesh");
    expect(normalizeState("WB")).toBe("west bengal");
    expect(normalizeState("NCT of Delhi")).toBe("delhi");
  });
});

describe("zoneForState", () => {
  it("matches a known state to its zone", () => {
    expect(zoneForState("Karnataka")?.id).toBe("south");
    expect(zoneForState("Assam")?.id).toBe("northeast");
    expect(zoneForState("Lakshadweep")?.id).toBe("remote");
  });
  it("returns null for unknown states", () => {
    expect(zoneForState("atlantis")).toBeNull();
    expect(zoneForState("")).toBeNull();
  });
});

describe("estimateShipping", () => {
  it("is free at and over the ₹999 threshold", () => {
    expect(estimateShipping(999, "Delhi")).toBe(0);
    expect(estimateShipping(1200, "Delhi")).toBe(0);
  });
  it("is free for empty carts", () => {
    expect(estimateShipping(0)).toBe(0);
  });
  it("uses the zone charge for the state", () => {
    expect(estimateShipping(500, "Assam")).toBe(99);
    expect(estimateShipping(500, "Andaman & Nicobar Islands")).toBe(129);
  });
  it("falls back to the default charge without a state", () => {
    expect(estimateShipping(500)).toBe(DEFAULT_SHIPPING_CHARGE);
  });
});
