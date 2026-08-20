"use client";

import { useMemo, useState } from "react";
import ProductCard from "@/components/ui/ProductCard";
import { categories } from "@/lib/categories";
import type { Product } from "@/lib/types";

interface ShopGridProps {
  products: Product[];
  initialCategory?: string;
  initialTag?: string;
}

type SortKey = "popular" | "price-asc" | "price-desc" | "rating";

const sortOptions: { key: SortKey; label: string }[] = [
  { key: "popular", label: "Most loved" },
  { key: "price-asc", label: "Price: low → high" },
  { key: "price-desc", label: "Price: high → low" },
  { key: "rating", label: "Top rated" },
];

export default function ShopGrid({
  products,
  initialCategory = "",
  initialTag = "",
}: ShopGridProps) {
  const [query, setQuery] = useState("");
  const [active, setActive] = useState(initialCategory);
  const [tag, setTag] = useState(initialTag);
  const [sort, setSort] = useState<SortKey>("popular");

  const chips = ["All", ...categories.map((c) => c.name)];
  const chipEmoji: Record<string, string> = {
    All: "✨",
    ...Object.fromEntries(categories.map((c) => [c.name, c.emoji])),
  };

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    const list = products.filter((p) => {
      const matchesCat = tag ? true : !active || active === "All" || p.category === active;
      const matchesTag = !tag || p.tags.includes(tag);
      const matchesQuery =
        !q ||
        p.name.toLowerCase().includes(q) ||
        p.tagline.toLowerCase().includes(q) ||
        p.tags.some((t) => t.includes(q));
      return matchesCat && matchesTag && matchesQuery;
    });

    return [...list].sort((a, b) => {
      switch (sort) {
        case "price-asc":
          return a.price - b.price;
        case "price-desc":
          return b.price - a.price;
        case "rating":
          return b.rating - a.rating || b.reviews - a.reviews;
        default:
          return b.reviews - a.reviews || b.rating - a.rating;
      }
    });
  }, [products, query, active, tag, sort]);

  return (
    <div className="flex flex-col gap-8">
      {/* search + sort */}
      <div className="flex flex-col items-center gap-4 sm:flex-row sm:justify-between">
        <div className="relative w-full max-w-md">
          <span className="pointer-events-none absolute left-5 top-1/2 -translate-y-1/2 text-lg">
            🔍
          </span>
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search bows, clips, gift sets…"
            className="h-13 w-full rounded-full border-2 border-blush bg-white py-3.5 pl-13 pr-5 text-sm font-semibold text-ink shadow-card transition-shadow duration-300 placeholder:text-ink-soft hover:shadow-pop focus:border-pink focus:shadow-pop focus:outline-none"
          />
        </div>

        <label className="flex items-center gap-2 text-sm font-bold text-ink-soft">
          Sort by
          <select
            value={sort}
            onChange={(e) => setSort(e.target.value as SortKey)}
            className="h-11 cursor-pointer rounded-full border-2 border-blush bg-white px-4 font-display text-sm font-semibold text-pink-dark shadow-card transition-shadow hover:shadow-pop focus:border-pink focus:outline-none"
          >
            {sortOptions.map((o) => (
              <option key={o.key} value={o.key}>
                {o.label}
              </option>
            ))}
          </select>
        </label>
      </div>

      {/* active collection pill */}
      {tag && (
        <div className="flex justify-center">
          <button
            onClick={() => setTag("")}
            className="shine-hover squish flex items-center gap-2 rounded-full bg-grad-gold px-5 py-2.5 font-display text-sm font-semibold text-white shadow-pop"
          >
            Collection: {tag} <span aria-hidden>✕</span>
          </button>
        </div>
      )}

      {/* category strip (Miniso-style) */}
      <div className="no-scrollbar -mx-4 flex snap-x items-center gap-2.5 overflow-x-auto px-4 pb-1 sm:mx-0 sm:flex-wrap sm:justify-center sm:overflow-visible sm:px-0">
        {chips.map((chip) => {
          const selected = active === chip;
          return (
            <button
              key={chip}
              onClick={() => setActive(chip)}
              className={`shine-hover squish flex shrink-0 snap-start items-center gap-1.5 rounded-full px-5 py-2.5 font-display text-sm font-semibold transition-colors ${
                selected
                  ? "bg-grad-button text-white shadow-pop"
                  : "border border-blush bg-white text-pink-dark hover:bg-blush/30"
              }`}
            >
              <span>{chipEmoji[chip]}</span>
              {chip}
            </button>
          );
        })}
      </div>

      {/* results meta */}
      <p className="text-center text-sm font-bold text-ink-soft">
        {filtered.length === 0
          ? "No cuties match right now"
          : `Showing ${filtered.length} of ${products.length} cuties ${filtered.length < products.length ? "✨" : "🎀"}`}
      </p>

      {/* results */}
      {filtered.length > 0 ? (
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {filtered.map((product, i) => (
            <ProductCard key={product.id} product={product} index={i} />
          ))}
        </div>
      ) : (
        <div className="flex flex-col items-center gap-4 py-20 text-center">
          <span className="animate-float text-6xl">🫧</span>
          <h3 className="font-display text-2xl font-semibold text-pink-deep">
            Oopsie, no bows found
          </h3>
          <p className="text-ink-soft">Try a different word or clear the filters.</p>
          <button
            onClick={() => {
              setQuery("");
              setActive("All");
              setTag("");
            }}
            className="btn-pop mt-2 rounded-full bg-grad-button px-6 py-3 font-bold text-white shadow-pop"
          >
            Clear filters ✨
          </button>
        </div>
      )}
    </div>
  );
}
