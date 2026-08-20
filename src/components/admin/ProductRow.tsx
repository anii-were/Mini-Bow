"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Button from "@/components/ui/Button";
import { formatPrice } from "@/lib/format";
import { useStore } from "@/lib/store";
import type { Product } from "@/lib/types";

export default function ProductRow({ product }: { product: Product }) {
  const router = useRouter();
  const { pushToast } = useStore();
  const [deleting, setDeleting] = useState(false);

  async function handleDelete() {
    if (!window.confirm(`Delete "${product.name}"? This can't be undone.`)) return;
    setDeleting(true);
    try {
      const res = await fetch(`/api/products/${encodeURIComponent(product.slug)}`, {
        method: "DELETE",
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok) throw new Error(data.error ?? "Delete failed");
      pushToast(`"${product.name}" deleted`, "🗑️");
      router.refresh();
    } catch (err) {
      pushToast(err instanceof Error ? err.message : "Delete failed", "😵");
      setDeleting(false);
    }
  }

  return (
    <li className="flex flex-wrap items-center gap-3 border-2 border-secondary bg-card px-4 py-3">
      <span
        className="flex h-10 w-10 shrink-0 items-center justify-center border-2 border-blush text-2xl"
        style={{ background: product.gradient }}
      >
        {product.emoji}
      </span>

      <div className="min-w-0 flex-1">
        <p className="truncate font-display text-[10px] text-ink">{product.name}</p>
        <p className="truncate text-xs text-ink-soft">
          /shop/{product.slug} · {product.category}
          {product.badge ? ` · ${product.badge}` : ""}
        </p>
      </div>

      <div className="flex items-center gap-4 text-sm font-bold text-ink">
        <span>{formatPrice(product.price)}</span>
        <span className={product.featured ? "text-gold" : "text-ink-soft"}>
          {product.featured ? "★ FEATURED" : "☆"}
        </span>
      </div>

      <div className="flex gap-1.5">
        <Button href={`/shop/${product.slug}`} variant="white" size="sm">VIEW</Button>
        <Button href={`/admin/${product.slug}/edit`} variant="ghost" size="sm">EDIT</Button>
        <button
          type="button"
          onClick={handleDelete}
          disabled={deleting}
          className="pixel-btn bg-card border-blush text-blush hover:bg-blush hover:text-bg disabled:opacity-50"
        >
          {deleting ? "..." : "DEL"}
        </button>
      </div>
    </li>
  );
}
