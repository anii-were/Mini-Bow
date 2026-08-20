import type { Metadata } from "next";
import WishlistClient from "@/components/wishlist/WishlistClient";
import { getProducts } from "@/lib/data";

export const metadata: Metadata = {
  title: "Wishlist",
  description: "Your saved Mini Bow favourites.",
};

export default async function WishlistPage() {
  const allProducts = await getProducts();
  return <WishlistClient allProducts={allProducts} />;
}
