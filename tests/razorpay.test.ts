import { createHmac } from "node:crypto";
import { describe, expect, it } from "vitest";
import { verifyRazorpaySignature } from "@/lib/razorpay";

const SECRET = "test-secret";

describe("verifyRazorpaySignature", () => {
  it("accepts a valid order|payment signature", () => {
    const orderId = "order_abcdef123";
    const paymentId = "pay_987654321";
    const signature = createHmac("sha256", SECRET)
      .update(`${orderId}|${paymentId}`)
      .digest("base64");
    expect(verifyRazorpaySignature({ orderId, paymentId, signature }, SECRET)).toBe(true);
  });
  it("rejects signatures over tampered order or payment ids", () => {
    const orderId = "order_abcdef123";
    const paymentId = "pay_987654321";
    const signature = createHmac("sha256", SECRET)
      .update(`${orderId}|${paymentId}`)
      .digest("base64");
    expect(verifyRazorpaySignature({ orderId: "order_HACKED", paymentId, signature }, SECRET)).toBe(false);
    expect(verifyRazorpaySignature({ orderId, paymentId: "pay_HACKED", signature }, SECRET)).toBe(false);
  });
  it("rejects a signature produced with a different secret", () => {
    const signature = createHmac("sha256", SECRET).update("order|pay").digest("base64");
    expect(verifyRazorpaySignature({ orderId: "order", paymentId: "pay", signature }, "other-secret")).toBe(false);
  });
});
