"use client";

import { useMemo, useState } from "react";
import { categories } from "@/lib/categories";
import ProductCard from "@/components/ui/ProductCard";
import type { Product } from "@/lib/types";

const sortOptions = [
  { value: "loved", label: "MOST LOVED" },
  { value: "price-asc", label: "PRICE LOW→HIGH" },
  { value: "price-desc", label: "PRICE HIGH→LOW" },
  { value: "rating", label: "TOP RATED" },
];

interface ShopGridProps {
  products: Product[];
  initialCategory?: string;
  initialTag?: string;
}

export default function ShopGrid({ products, initialCategory, initialTag }: ShopGridProps) {
  const [query, setQuery] = useState("");
  const [active, setActive] = useState(initialCategory ?? "");
  const [tag, setTag] = useState(initialTag ?? "");
  const [sort, setSort] = useState("loved");

  const filtered = useMemo(() => {
    let list = [...products];

    if (active) list = list.filter((p) => p.category === active);
    if (tag) list = list.filter((p) => p.tags?.includes(tag));
    if (query.trim()) {
      const q = query.toLowerCase();
      list = list.filter(
        (p) =>
          p.name.toLowerCase().includes(q) ||
          p.tagline?.toLowerCase().includes(q) ||
          p.category.toLowerCase().includes(q)
      );
    }

    switch (sort) {
      case "price-asc": list.sort((a, b) => a.price - b.price); break;
      case "price-desc": list.sort((a, b) => b.price - a.price); break;
      case "rating": list.sort((a, b) => b.rating - a.rating); break;
      default: list.sort((a, b) => b.reviews - a.reviews);
    }

    return list;
  }, [products, active, tag, query, sort]);

  const count = filtered.length;

  return (
    <div className="flex flex-col gap-6">
      {/* search */}
      <div className="relative max-w-md">
        <span className="absolute left-3 top-1/2 -translate-y-1/2 text-ink-soft">🔍</span>
        <input
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Search bows..."
          className="pixel-input w-full pl-9"
        />
      </div>

      {/* category strip */}
      <div className="no-scrollbar flex flex-wrap gap-1.5">
        <button
          onClick={() => { setActive(""); setTag(""); }}
          className={`category-pill ${!active && !tag ? "bg-blush text-bg border-blush-soft" : ""}`}
        >
          ALL ✦
        </button>
        {categories.map((cat) => (
          <button
            key={cat.name}
            onClick={() => { setActive(active === cat.name ? "" : cat.name); setTag(""); }}
            className={`category-pill ${active === cat.name ? "bg-blush text-bg border-blush-soft" : ""}`}
          >
            {cat.emoji} {cat.name.toUpperCase()}
          </button>
        ))}
      </div>

      {/* collection tag */}
      {tag && (
        <div className="flex items-center gap-2">
          <span className="border-2 border-gold bg-gold/20 px-2 py-0.5 text-[9px] font-bold text-gold">
            COLLECTION: {tag.toUpperCase()}
          </span>
          <button onClick={() => setTag("")} className="text-xs text-ink-soft hover:text-blush">
            ✕ CLEAR
          </button>
        </div>
      )}

      {/* sort + count */}
      <div className="flex items-center justify-between">
        <span className="text-[10px] font-bold uppercase tracking-widest text-ink-soft" style={{ fontFamily: "var(--font-display)" }}>
          SHOWING {count} OF {products.length} CUTIES
        </span>
        <select
          value={sort}
          onChange={(e) => setSort(e.target.value)}
          className="pixel-input py-1.5 pr-6 text-sm"
        >
          {sortOptions.map((opt) => (
            <option key={opt.value} value={opt.value}>{opt.label}</option>
          ))}
        </select>
      </div>

      {/* grid */}
      {count > 0 ? (
        <div className="grid grid-cols-2 gap-4 sm:gap-5 lg:grid-cols-3 xl:grid-cols-4">
          {filtered.map((p, i) => (
            <ProductCard key={p.id} product={p} index={i} />
          ))}
        </div>
      ) : (
        <div className="flex flex-col items-center gap-4 py-16 text-center">
          <span className="text-5xl">🔍</span>
          <p className="font-display text-sm text-ink">NO BOWS FOUND</p>
          <button
            onClick={() => { setQuery(""); setActive(""); setTag(""); }}
            className="pixel-btn bg-blush border-blush-soft text-bg"
          >
            CLEAR FILTERS
          </button>
        </div>
      )}
    </div>
  );
}
