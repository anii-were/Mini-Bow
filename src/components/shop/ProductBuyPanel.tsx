"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { formatPrice } from "@/lib/format";
import { useStore } from "@/lib/store";
import type { Product } from "@/lib/types";
import QtyStepper from "@/components/ui/QtyStepper";

interface ProductBuyPanelProps {
  product: Product;
}

export default function ProductBuyPanel({ product }: ProductBuyPanelProps) {
  const { addToCart, toggleWishlist, pushToast } = useStore();
  const router = useRouter();
  const [qty, setQty] = useState(1);
  const [saved, setSaved] = useState(false);

  const off = product.compareAtPrice
    ? Math.round(((product.compareAtPrice - product.price) / product.compareAtPrice) * 100)
    : 0;

  function handleAdd() {
    addToCart(product, qty);
    pushToast(`${qty}× ${product.name} added`, "🛒");
  }

  function handleBuyNow() {
    addToCart(product, qty);
    router.push("/checkout");
  }

  function handleWishlist() {
    toggleWishlist(product.id);
    setSaved(!saved);
  }

  return (
    <div className="flex flex-col gap-5">
      {/* price */}
      <div className="flex items-center gap-3">
        <span className="price-tag font-display text-lg text-bg">{formatPrice(product.price)}</span>
        {product.compareAtPrice && (
          <span className="text-sm text-ink-soft line-through">{formatPrice(product.compareAtPrice)}</span>
        )}
        {off > 0 && (
          <span className="border-2 border-blush bg-blush/20 px-2 py-0.5 text-[9px] font-bold text-blush">
            SAVE {off}%
          </span>
        )}
      </div>

      {/* qty */}
      <div>
        <p className="mb-2 text-[10px] font-bold uppercase tracking-widest text-ink-soft" style={{ fontFamily: "var(--font-display)" }}>
          Quantity
        </p>
        <QtyStepper qty={qty} onChange={setQty} />
        <p className="mt-1.5 text-xs text-ink-soft">MAX 10 PER ORDER</p>
      </div>

      {/* buttons */}
      <div className="flex flex-col gap-2">
        <button onClick={handleBuyNow} className="pixel-btn w-full justify-center bg-gold border-[#ffee55] text-bg">
          ★ BUY NOW
        </button>
        <button onClick={handleAdd} className="pixel-btn w-full justify-center bg-blush border-blush-soft text-bg">
          ADD TO CART 🛒
        </button>
        <button
          onClick={handleWishlist}
          className={`pixel-btn w-full justify-center ${
            saved
              ? "bg-blush border-blush-soft text-bg"
              : "bg-cream border-secondary text-ink"
          }`}
        >
          {saved ? "♥ SAVED TO WISHLIST" : "♡ ADD TO WISHLIST"}
        </button>
      </div>

      {/* trust badges */}
      <div className="grid grid-cols-3 gap-2">
        {[
          { emoji: "🚚", label: "FREE SHIPPING" },
          { emoji: "🔄", label: "7-DAY RETURNS" },
          { emoji: "💳", label: "COD AVAILABLE" },
        ].map((b) => (
          <div key={b.label} className="border-2 border-secondary bg-card p-3 text-center">
            <span className="block text-xl">{b.emoji}</span>
            <span className="mt-1 block text-[8px] font-bold text-ink-soft" style={{ fontFamily: "var(--font-display)" }}>
              {b.label}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}
