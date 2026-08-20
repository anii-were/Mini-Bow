"use client";

import Link from "next/link";
import { useState } from "react";
import { useReveal } from "@/hooks/useReveal";
import { discountPercent, formatPrice } from "@/lib/format";
import { useStore } from "@/lib/store";
import type { Product } from "@/lib/types";
import ProductArt from "./ProductArt";

interface ProductCardProps {
  product: Product;
  index?: number;
}

const badgeStyles: Record<string, string> = {
  Bestseller: "bg-gold text-bg border border-[#ffee55]",
  New: "bg-mint text-bg border border-[#88ffbb]",
  Sale: "bg-blush text-bg border border-blush-soft",
};

export default function ProductCard({ product, index = 0 }: ProductCardProps) {
  const { ref, style } = useReveal<HTMLDivElement>((index % 4) * 80);
  const [added, setAdded] = useState(false);

  const { addToCart, toggleWishlist, isWished } = useStore();
  const wished = isWished(product.id);

  const off = discountPercent(product);
  const stars = "★★★★★".slice(0, Math.round(product.rating)).padEnd(5, "☆");

  function handleAdd(e: React.MouseEvent) {
    e.preventDefault();
    e.stopPropagation();
    addToCart(product, 1);
    setAdded(true);
    setTimeout(() => setAdded(false), 1200);
  }

  return (
    <div ref={ref} className="reveal h-full" style={style}>
      <Link href={`/shop/${product.slug}`} className="group block h-full">
        <div className="pixel-card relative flex h-full flex-col overflow-hidden">
          {/* wishlist */}
          <button
            aria-label={wished ? "Remove from wishlist" : "Add to wishlist"}
            onClick={(e) => {
              e.preventDefault();
              e.stopPropagation();
              toggleWishlist(product.id);
            }}
            className={`squish absolute right-2 top-2 z-10 flex h-8 w-8 items-center justify-center border-2 text-sm ${
              wished
                ? "border-blush bg-blush text-bg"
                : "border-secondary bg-card text-ink-soft"
            }`}
          >
            <span key={wished ? "saved" : "unsaved"} className="animate-pop-in inline-block">
              {wished ? "♥" : "♡"}
            </span>
          </button>

          <div className="relative">
            <ProductArt
              emoji={product.emoji}
              gradient={product.gradient}
              image={product.image}
              size="md"
              className="aspect-square w-full transition-transform duration-200 group-hover:scale-[1.03]"
            />
            {product.badge && (
              <span
                className={`animate-wiggle absolute left-2 top-2 z-10 border-2 px-2 py-0.5 text-[9px] font-bold uppercase tracking-wide ${
                  badgeStyles[product.badge]
                }`}
              >
                {product.badge === "Sale" && off ? `-${off}%` : product.badge}
              </span>
            )}
          </div>

          <div className="flex flex-1 flex-col gap-1 p-4">
            <div className="flex items-center justify-between">
              <span className="text-[9px] font-bold uppercase tracking-widest text-ink-soft">
                {product.category}
              </span>
              <span className="flex items-center gap-0.5 text-xs font-bold text-gold">
                {stars} <span className="text-[9px] text-ink-soft">({product.reviews})</span>
              </span>
            </div>

            <h3 className="font-display text-[11px] leading-snug text-ink transition-colors group-hover:text-blush">
              {product.name}
            </h3>
            <p className="text-sm text-ink-soft">{product.tagline}</p>

            <div className="mt-auto flex items-center justify-between pt-2">
              <div className="flex flex-col">
                <span className="font-display text-sm font-bold text-gold">
                  {formatPrice(product.price)}
                </span>
                {product.compareAtPrice && (
                  <span className="text-xs text-ink-soft line-through">
                    {formatPrice(product.compareAtPrice)}
                  </span>
                )}
              </div>

              <button
                onClick={handleAdd}
                className={`pixel-btn text-[8px] ${
                  added
                    ? "bg-mint border-[#88ffbb] text-bg"
                    : "bg-blush border-blush-soft text-bg"
                }`}
              >
                {added ? "Added ✓" : "+ Add"}
              </button>
            </div>
          </div>
        </div>
      </Link>
    </div>
  );
}
