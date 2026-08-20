import type { Metadata } from "next";
import CartClient from "@/components/cart/CartClient";

export const metadata: Metadata = {
  title: "Cart",
  description: "Your cute picks, ready to check out.",
};

export default function CartPage() {
  return <CartClient />;
}
