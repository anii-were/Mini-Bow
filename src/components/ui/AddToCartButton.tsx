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
      className={`pixel-btn relative shrink-0 overflow-hidden ${
        added ? "bg-mint border-[#88ffbb] text-bg" : "bg-blush border-blush-soft text-bg"
      } ${className}`}
    >
      {added ? "Added ✓" : "Add to cart"}
    </button>
  );
}
