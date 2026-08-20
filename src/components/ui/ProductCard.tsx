"use client";

import Link from "next/link";
import { useRef, useState } from "react";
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
  Bestseller: "bg-gold-soft text-pink-deep border border-gold",
  New: "bg-mint/60 text-pink-deep border border-mint",
  Sale: "bg-pink text-white border border-pink",
};

export default function ProductCard({ product, index = 0 }: ProductCardProps) {
  const { ref, style } = useReveal<HTMLDivElement>((index % 4) * 90);
  const cardRef = useRef<HTMLDivElement>(null);
  const [added, setAdded] = useState(false);
  const [tilt, setTilt] = useState({ rx: 0, ry: 0 });

  const { addToCart, toggleWishlist, isWished } = useStore();
  const wished = isWished(product.id);

  const off = discountPercent(product);
  const stars = "★★★★★".slice(0, Math.round(product.rating)).padEnd(5, "☆");

  function handleMove(e: React.MouseEvent<HTMLDivElement>) {
    const el = cardRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width - 0.5;
    const py = (e.clientY - rect.top) / rect.height - 0.5;
    setTilt({ rx: -py * 7, ry: px * 9 });
  }

  function handleLeave() {
    setTilt({ rx: 0, ry: 0 });
  }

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
        <div
          ref={cardRef}
          onMouseMove={handleMove}
          onMouseLeave={handleLeave}
          className="shine-hover relative flex h-full flex-col overflow-hidden rounded-[28px] border border-blush/50 bg-card shadow-card transition-shadow duration-300 group-hover:shadow-pop-lg"
          style={{
            transform: `perspective(900px) rotateX(${tilt.rx}deg) rotateY(${tilt.ry}deg)`,
            transition: "transform 0.18s ease-out, box-shadow 0.3s ease",
          }}
        >
          {/* wishlist */}
          <button
            aria-label={wished ? "Remove from wishlist" : "Add to wishlist"}
            onClick={(e) => {
              e.preventDefault();
              e.stopPropagation();
              toggleWishlist(product.id);
            }}
            className={`squish absolute right-3 top-3 z-10 flex h-10 w-10 items-center justify-center rounded-full text-lg shadow-sticker backdrop-blur-sm ${
              wished ? "bg-pink text-white" : "bg-white/90 text-pink-dark"
            }`}
          >
            <span key={wished ? "saved" : "unsaved"} className="animate-pop-in inline-block">
              {wished ? "💗" : "🤍"}
            </span>
          </button>

          <div className="relative">
            <ProductArt
              emoji={product.emoji}
              gradient={product.gradient}
              image={product.image}
              size="md"
              className="aspect-square w-full transition-transform duration-500 group-hover:scale-105"
            />
            {product.badge && (
              <span
                className={`animate-wiggle absolute left-3 top-3 z-10 rounded-full px-3 py-1 text-[11px] font-extrabold uppercase tracking-wide shadow-sticker ${
                  badgeStyles[product.badge]
                }`}
              >
                {product.badge === "Sale" && off ? `-${off}%` : product.badge}
              </span>
            )}
          </div>

          <div className="flex flex-1 flex-col gap-1.5 p-5">
            <div className="flex items-center justify-between">
              <span className="text-[11px] font-bold uppercase tracking-widest text-ink-soft">
                {product.category}
              </span>
              <span className="flex items-center gap-1 text-sm font-bold text-gold">
                {stars} <span className="text-[11px] font-semibold text-ink-soft">({product.reviews})</span>
              </span>
            </div>

            <h3 className="font-display text-lg font-semibold leading-snug text-pink-deep transition-colors group-hover:text-pink-dark">
              {product.name}
            </h3>
            <p className="text-sm text-ink-soft">{product.tagline}</p>

            <div className="mt-auto flex items-center justify-between pt-3">
              <div className="flex flex-col">
                <span className="font-display text-xl font-semibold text-pink-deep">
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
                className={`btn-pop relative overflow-hidden rounded-full px-4 py-2 text-sm font-bold text-white shadow-pop ${
                  added ? "bg-mint" : "bg-grad-button"
                }`}
                style={{ color: added ? "#3d6b50" : undefined }}
              >
                {added ? "Added ✓" : "+ Add"}
                {added && (
                  <span className="absolute inset-0 flex items-center justify-center text-2xl">✨</span>
                )}
              </button>
            </div>
          </div>
        </div>
      </Link>
    </div>
  );
}
