"use client";

import { useState } from "react";
import { useStore } from "@/lib/store";
import type { Product } from "@/lib/types";

interface AddToCartButtonProps {
  product: Product;
  className?: string;
}

export default function AddToCartButton({ product, className = "" }: AddToCartButtonProps) {
  const { addToCart } = useStore();
  const [added, setAdded] = useState(false);

  function handleClick(e: React.MouseEvent) {
    e.preventDefault();
    e.stopPropagation();
    addToCart(product, 1);
    setAdded(true);
    setTimeout(() => setAdded(false), 1200);
  }

  return (
    <button
      onClick={handleClick}
      className={`btn-pop relative shrink-0 overflow-hidden rounded-full px-4 py-2 text-sm font-bold text-white shadow-pop ${
        added ? "bg-mint" : "bg-grad-button"
      } ${className}`}
      style={{ color: added ? "#3d6b50" : undefined }}
    >
      {added ? "Added ✓" : "Add to cart 🛍️"}
      {added && (
        <span className="absolute inset-0 flex items-center justify-center text-2xl">✨</span>
      )}
    </button>
  );
}
