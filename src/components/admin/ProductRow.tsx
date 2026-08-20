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
    <li className="flex flex-wrap items-center gap-3 rounded-3xl border-2 border-blush/40 bg-white px-4 py-3">
      <span
        className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl text-3xl shadow-sticker"
        style={{ background: product.gradient }}
      >
        {product.emoji}
      </span>

      <div className="min-w-0 flex-1">
        <p className="truncate font-display font-semibold text-pink-deep">{product.name}</p>
        <p className="truncate text-xs font-semibold text-ink-soft">
          /shop/{product.slug} · {product.category}
          {product.badge ? ` · ${product.badge}` : ""}
        </p>
      </div>

      <div className="flex items-center gap-4 text-sm font-bold text-ink">
        <span>{formatPrice(product.price)}</span>
        <span className={product.featured ? "text-gold" : "text-blush"}>
          {product.featured ? "★ featured" : "☆"}
        </span>
      </div>

      <div className="flex gap-2">
        <Button href={`/shop/${product.slug}`} variant="white" size="sm">View</Button>
        <Button href={`/admin/${product.slug}/edit`} variant="ghost" size="sm">Edit</Button>
        <button
          type="button"
          onClick={handleDelete}
          disabled={deleting}
          className="squish rounded-full border-2 border-pink px-4 py-2 text-sm font-bold text-pink-dark transition-colors hover:bg-pink hover:text-white disabled:opacity-50"
        >
          {deleting ? "…" : "Delete"}
        </button>
      </div>
    </li>
  );
}
