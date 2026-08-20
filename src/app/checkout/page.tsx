import type { Metadata } from "next";
import CheckoutClient from "@/components/checkout/CheckoutClient";

export const metadata: Metadata = {
  title: "Checkout",
  description: "Almost there — finish your Mini Bow order.",
};

export default function CheckoutPage() {
  return <CheckoutClient />;
}
