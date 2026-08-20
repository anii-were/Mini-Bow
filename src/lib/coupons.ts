export type CouponCode = "WELCOME10" | "CUTIE20" | "FREESHIP";

export interface Coupon {
  code: CouponCode;
  label: string;
  description: string;
  type: "percent" | "freeship";
  value: number;
  minSpend: number;
}

import { DEFAULT_SHIPPING_CHARGE, estimateShipping } from "./shipping";

export const SHIPPING_FLAT = DEFAULT_SHIPPING_CHARGE;

export const coupons: Coupon[] = [
  {
    code: "WELCOME10",
    label: "Welcome treat",
    description: "10% off your first order",
    type: "percent",
    value: 10,
    minSpend: 0,
  },
  {
    code: "CUTIE20",
    label: "Cutie special",
    description: "20% off on orders over ₹999",
    type: "percent",
    value: 20,
    minSpend: 999,
  },
  {
    code: "FREESHIP",
    label: "Free shipping",
    description: "Shipping on us, no minimum",
    type: "freeship",
    value: 0,
    minSpend: 0,
  },
];

export function getCoupon(code: string): Coupon | undefined {
  const normalized = code.trim().toUpperCase();
  return coupons.find((c) => c.code === normalized);
}

export function baseShipping(subtotal: number, state?: string): number {
  return estimateShipping(subtotal, state);
}

export interface Totals {
  subtotal: number;
  discount: number;
  shipping: number;
  total: number;
}

export function computeTotals(
  subtotal: number,
  couponCode: CouponCode | null,
  state?: string
): Totals {
  const shipping = baseShipping(subtotal, state);
  if (!couponCode) {
    return { subtotal, discount: 0, shipping, total: subtotal + shipping };
  }
  const coupon = coupons.find((c) => c.code === couponCode);
  const valid = coupon && subtotal >= coupon.minSpend;
  const discount = valid && coupon.type === "percent"
    ? Math.round((subtotal * coupon.value) / 100)
    : 0;
  const finalShipping = valid && coupon.type === "freeship" ? 0 : shipping;
  const total = Math.max(0, subtotal - discount) + finalShipping;
  return { subtotal, discount, shipping: finalShipping, total };
}
