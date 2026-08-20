import mongoose, { model, models, Schema } from "mongoose";
import type { AdminOrder, OrderStatus, OrderSummary } from "@/lib/types";
import { GATEWAY_ORDER } from "@/lib/payments";

export const ORDER_STATUSES: OrderStatus[] = ["placed", "packed", "shipped", "delivered"];

const orderSchema = new Schema(
  {
    orderNumber: { type: String, required: true, unique: true, index: true },
    items: [
      {
        slug: { type: String, required: true },
        name: { type: String, required: true },
        emoji: { type: String, default: "🎀" },
        price: { type: Number, required: true, min: 0 },
        qty: { type: Number, required: true, min: 1, max: 10 },
      },
    ],
    subtotal: { type: Number, required: true, min: 0 },
    discount: { type: Number, default: 0, min: 0 },
    shipping: { type: Number, default: 0, min: 0 },
    total: { type: Number, required: true, min: 0 },
    coupon: { type: String, default: null },
    paymentMethod: {
      type: String,
      required: true,
      enum: ["cod", ...GATEWAY_ORDER],
    },
    customer: {
      name: { type: String, required: true },
      email: { type: String, required: true },
      phone: { type: String, required: true },
      whatsapp: { type: String },
      address: { type: String, required: true },
      city: { type: String, required: true },
      state: { type: String, required: true },
      pincode: { type: String, required: true },
    },
    passport: {
      customerId: { type: String, default: null },
      hasPassport: { type: Boolean, default: false },
      passportNumber: { type: String, default: null },
      stampsEarned: { type: Number, default: 0 },
      stampsAfter: { type: Number, default: 0 },
      passportSize: { type: Number, default: 20 },
      newlyUnlocked: { type: [String], default: [] },
    },
    status: {
      type: String,
      default: "placed",
      enum: ["placed", "packed", "shipped", "delivered"],
    },
    payment: {
      method: { type: String, default: null },
      gatewayOrderId: { type: String, default: null },
      gatewayPaymentId: { type: String, default: null },
      status: {
        type: String,
        default: "pending",
        enum: ["pending", "paid", "failed"],
      },
      paidAt: { type: Date, default: null },
    },
  },
  { timestamps: true }
);

export const OrderModel =
  (models.Order as typeof mongoose.Model) ?? model("Order", orderSchema);

export function generateOrderNumber(): string {
  const time = Date.now().toString(36).toUpperCase().slice(-5);
  const rand = Math.floor(1000 + Math.random() * 9000);
  return `MB-${time}${rand}`;
}

interface OrderDoc {
  orderNumber: string;
  items: { slug: string; name: string; emoji: string; price: number; qty: number }[];
  subtotal: number;
  discount: number;
  shipping: number;
  total: number;
  coupon: string | null;
  paymentMethod: string;
  customer: {
    name: string;
    email: string;
    phone: string;
    whatsapp?: string;
    address: string;
    city: string;
    state: string;
    pincode: string;
  };
  passport: {
    customerId: string | null;
    hasPassport: boolean;
    passportNumber: string | null;
    stampsEarned: number;
    stampsAfter: number;
    passportSize: number;
    newlyUnlocked: string[];
  };
  status: OrderStatus;
  createdAt: Date | string;
  payment?: {
    method: string | null;
    gatewayOrderId: string | null;
    gatewayPaymentId: string | null;
    status: "pending" | "paid" | "failed";
    paidAt: Date | string | null;
  };
}

export function toOrderSummary(doc: OrderDoc): OrderSummary {
  return {
    orderNumber: doc.orderNumber,
    status: doc.status,
    items: doc.items,
    subtotal: doc.subtotal,
    discount: doc.discount,
    shipping: doc.shipping,
    total: doc.total,
    coupon: doc.coupon,
    paymentMethod: doc.paymentMethod,
    payment: doc.payment
      ? {
          status: doc.payment.status,
          paidAt: doc.payment.paidAt ? new Date(doc.payment.paidAt).toISOString() : null,
        }
      : null,
    customerName: doc.customer.name,
    placedAt: new Date(doc.createdAt).toISOString(),
    passport: doc.passport
      ? {
          customerId: doc.passport.customerId ?? "",
          hasPassport: doc.passport.hasPassport,
          passportNumber: doc.passport.passportNumber,
          stampsEarned: doc.passport.stampsEarned,
          stampsAfter: doc.passport.stampsAfter,
          passportSize: doc.passport.passportSize || 20,
          newlyUnlocked: doc.passport.newlyUnlocked ?? [],
        }
      : null,
  };
}

export function toAdminOrder(doc: OrderDoc): AdminOrder {
  return {
    ...toOrderSummary(doc),
    email: doc.customer.email,
    phone: doc.customer.phone,
    whatsapp: doc.customer.whatsapp ?? doc.customer.phone,
    address: doc.customer.address,
    city: doc.customer.city,
    state: doc.customer.state,
    pincode: doc.customer.pincode,
  };
}
