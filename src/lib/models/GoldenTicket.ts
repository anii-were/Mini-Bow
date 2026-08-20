import mongoose, { model, models, Schema } from "mongoose";
import type { GoldenTicket } from "@/lib/types";
import { nextSequence } from "./Customer";

const goldenTicketSchema = new Schema(
  {
    code: { type: String, required: true, unique: true, index: true },
    status: { type: String, enum: ["valid", "redeemed"], default: "valid" },
    prize: { type: String, default: null },
    orderNumber: { type: String, default: null },
    note: { type: String, default: "" },
    redeemedAt: { type: Date, default: null },
  },
  { timestamps: true }
);

export const GoldenTicketModel =
  (models.GoldenTicket as typeof mongoose.Model) ??
  model("GoldenTicket", goldenTicketSchema);

export async function createTicketCode(): Promise<string> {
  const seq = await nextSequence("goldenTicket");
  return `MB-GT-${String(seq).padStart(3, "0")}`;
}

interface GoldenTicketDoc {
  code: string;
  status: "valid" | "redeemed";
  prize: string | null;
  orderNumber: string | null;
  note: string;
  redeemedAt: Date | string | null;
  createdAt: Date | string;
}

export function toGoldenTicket(doc: GoldenTicketDoc): GoldenTicket {
  return {
    code: doc.code,
    status: doc.status,
    prize: doc.prize,
    orderNumber: doc.orderNumber,
    note: doc.note,
    redeemedAt: doc.redeemedAt ? new Date(doc.redeemedAt).toISOString() : null,
    createdAt: new Date(doc.createdAt).toISOString(),
  };
}
