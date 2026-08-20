"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { discountPercent, formatPrice } from "@/lib/format";
import { useStore } from "@/lib/store";
import type { Product } from "@/lib/types";
import QtyStepper from "@/components/ui/QtyStepper";

export default function ProductBuyPanel({ product }: { product: Product }) {
  const router = useRouter();
  const [qty, setQty] = useState(1);
  const { addToCart, toggleWishlist, isWished } = useStore();
  const wished = isWished(product.id);
  const off = discountPercent(product);

  function handleBuyNow() {
    addToCart(product, qty);
    router.push("/checkout");
  }

  return (
    <div className="flex flex-col gap-6">
      {/* price */}
      <div className="flex flex-wrap items-center gap-3">
        <span className="price-tag font-display text-4xl font-semibold text-pink-deep">
          {formatPrice(product.price)}
        </span>
        {product.compareAtPrice && (
          <span className="text-lg text-ink-soft line-through">
            {formatPrice(product.compareAtPrice)}
          </span>
        )}
        {off && (
          <span className="rounded-full bg-pink px-2.5 py-1 text-xs font-extrabold uppercase text-white shadow-sticker">
            Save {off}%
          </span>
        )}
      </div>

      {/* qty */}
      <div className="flex items-center gap-4">
        <span className="text-sm font-bold text-ink">Quantity</span>
        <QtyStepper qty={qty} onChange={setQty} />
        <span className="text-xs font-semibold text-ink-soft">Max 10 per order</span>
      </div>

      <div className="flex flex-col gap-3 sm:flex-row">
        <button
          onClick={() => addToCart(product, qty)}
          className="btn-pop shine-hover flex flex-1 items-center justify-center gap-2 rounded-full px-8 py-4 font-display text-lg font-semibold text-white shadow-pop bg-grad-button"
        >
          Add to cart 🛍️
        </button>
        <button
          onClick={handleBuyNow}
          className="btn-pop shine-hover flex flex-1 items-center justify-center gap-2 rounded-full bg-grad-gold px-8 py-4 font-display text-lg font-semibold text-white shadow-pop"
        >
          Buy now ⚡
        </button>
      </div>

      <button
        onClick={() => toggleWishlist(product.id)}
        className={`btn-pop shine-hover flex items-center justify-center gap-2 rounded-full border-2 px-6 py-3.5 font-display font-semibold shadow-sticker ${
          wished ? "border-pink bg-pink text-white" : "border-blush bg-white text-pink-dark"
        }`}
      >
        {wished ? "💗 Saved to wishlist" : "🤍 Add to wishlist"}
      </button>

      <div className="grid grid-cols-3 gap-3 rounded-[24px] border border-blush/50 bg-white/70 p-4 text-center text-xs font-bold text-ink">
        <div className="flex flex-col items-center gap-1">
          <span className="hover-wobble text-xl">🚚</span> Free ship over ₹999
        </div>
        <div className="flex flex-col items-center gap-1">
          <span className="hover-wobble text-xl">🔄</span> 7-day returns
        </div>
        <div className="flex flex-col items-center gap-1">
          <span className="hover-wobble text-xl">💳</span> Secure payment
        </div>
      </div>
    </div>
  );
}
