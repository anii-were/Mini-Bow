import { describe, expect, it } from "vitest";
import { formatPrice, discountPercent } from "@/lib/format";
import type { Product } from "@/lib/types";

function product(partial: Partial<Product>): Product {
  return {
    price: 0,
    name: "x",
    slug: "x",
    id: "x",
    tagline: "",
    description: "",
    category: "Classic Bows",
    emoji: "",
    gradient: "",
    rating: 0,
    reviews: 0,
    featured: false,
    tags: [],
    ...partial,
  };
}

describe("formatPrice", () => {
  it("formats with the Indian grouping", () => {
    expect(formatPrice(1299)).toBe("₹1,299");
    expect(formatPrice(99)).toBe("₹99");
    expect(formatPrice(100000)).toBe("₹1,00,000");
  });
});

describe("discountPercent", () => {
  it("returns null when there is no meaningful sale", () => {
    expect(discountPercent(product({ price: 100 }))).toBeNull();
    expect(discountPercent(product({ price: 100, compareAtPrice: 100 }))).toBeNull();
    expect(discountPercent(product({ price: 120, compareAtPrice: 100 }))).toBeNull();
  });
  it("computes the rounded discount percentage", () => {
    expect(discountPercent(product({ price: 150, compareAtPrice: 200 }))).toBe(25);
    expect(discountPercent(product({ price: 100, compareAtPrice: 149 }))).toBe(33);
  });
});
