import mongoose, { model, models, Schema } from "mongoose";
import type { Customer, CustomerSummary } from "@/lib/types";

const customerSchema = new Schema(
  {
    customerId: { type: String, required: true, unique: true, index: true },
    name: { type: String, required: true },
    whatsapp: { type: String, required: true },
    email: { type: String, required: true },
    passportActive: { type: Boolean, default: true },
    stamps: { type: Number, default: 0, min: 0 },
    ordersCount: { type: Number, default: 0, min: 0 },
    lastOrderAt: { type: Date, default: null },
  },
  { timestamps: true }
);

export const CustomerModel =
  (models.Customer as typeof mongoose.Model) ?? model("Customer", customerSchema);

const counterSchema = new Schema({
  _id: { type: String, required: true },
  seq: { type: Number, default: 0 },
});

export const CounterModel =
  (models.Counter as typeof mongoose.Model) ?? model("Counter", counterSchema);

export async function nextSequence(name: string): Promise<number> {
  const doc = await CounterModel.findOneAndUpdate(
    { _id: name },
    { $inc: { seq: 1 } },
    { new: true, upsert: true }
  );
  return (doc?.seq ?? 0) as number;
}

export async function createCustomerId(): Promise<string> {
  const seq = await nextSequence("customer");
  return `MB${1000 + seq}`;
}

interface CustomerDoc {
  _id: unknown;
  customerId: string;
  name: string;
  whatsapp: string;
  email: string;
  passportActive: boolean;
  stamps: number;
  ordersCount: number;
  lastOrderAt: Date | string | null;
  createdAt: Date | string;
}

export function toCustomer(doc: CustomerDoc): Customer {
  return {
    customerId: doc.customerId,
    name: doc.name,
    whatsapp: doc.whatsapp,
    email: doc.email,
    passportActive: doc.passportActive,
    stamps: doc.stamps,
    ordersCount: doc.ordersCount,
    lastOrderAt: doc.lastOrderAt ? new Date(doc.lastOrderAt).toISOString() : null,
    createdAt: new Date(doc.createdAt).toISOString(),
  };
}

export function toCustomerSummary(doc: CustomerDoc): CustomerSummary {
  return {
    customerId: doc.customerId,
    name: doc.name,
    passportActive: doc.passportActive,
    stamps: doc.stamps,
  };
}
