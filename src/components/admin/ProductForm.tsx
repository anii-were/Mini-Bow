"use client";

import { useEffect, useState, type FormEvent } from "react";
import { useRouter } from "next/navigation";
import Button from "@/components/ui/Button";
import { categories } from "@/lib/categories";
import type { Category, Product } from "@/lib/types";

const inputCls =
  "h-12 w-full rounded-full border-2 border-blush bg-white px-5 text-sm font-semibold text-ink placeholder:text-ink-soft focus:border-pink focus:outline-none";
const areaCls =
  "w-full rounded-3xl border-2 border-blush bg-white px-5 py-3.5 text-sm font-semibold text-ink placeholder:text-ink-soft focus:border-pink focus:outline-none";
const labelCls = "mb-1.5 block font-display text-sm font-semibold text-pink-deep";

const emptyDraft = {
  name: "",
  slug: "",
  tagline: "",
  description: "",
  price: "",
  compareAtPrice: "",
  category: "Classic Bows",
  emoji: "🎀",
  gradient: "",
  rating: "4.8",
  reviews: "0",
  badge: "",
  featured: false,
  tags: "",
};

type Draft = typeof emptyDraft;

function toDraft(product: Product): Draft {
  return {
    name: product.name,
    slug: product.slug,
    tagline: product.tagline ?? "",
    description: product.description ?? "",
    price: String(product.price),
    compareAtPrice: product.compareAtPrice != null ? String(product.compareAtPrice) : "",
    category: product.category,
    emoji: product.emoji ?? "🎀",
    gradient: product.gradient ?? "",
    rating: String(product.rating ?? 4.8),
    reviews: String(product.reviews ?? 0),
    badge: product.badge ?? "",
    featured: product.featured ?? false,
    tags: (product.tags ?? []).join(", "),
  };
}

export default function ProductForm({ slug }: { slug?: string }) {
  const isEdit = typeof slug === "string";
  const router = useRouter();
  const [draft, setDraft] = useState<Draft>(emptyDraft);
  const [status, setStatus] = useState<"idle" | "loading" | "error">(isEdit ? "loading" : "idle");
  const [notice, setNotice] = useState("");

  useEffect(() => {
    if (!isEdit) return;
    let cancelled = false;
    fetch(`/api/products/${encodeURIComponent(slug as string)}`)
      .then(async (res) => {
        const data = await res.json();
        if (cancelled) return;
        if (!res.ok) throw new Error(data.error ?? "Failed to load product");
        setDraft(toDraft(data as Product));
        setStatus("idle");
      })
      .catch((err: unknown) => {
        if (cancelled) return;
        setNotice(err instanceof Error ? err.message : "Could not load this product.");
        setStatus("error");
      });
    return () => {
      cancelled = true;
    };
  }, [isEdit, slug]);

  function set<K extends keyof Draft>(key: K, value: Draft[K]) {
    setDraft((d) => ({ ...d, [key]: value }));
  }

  async function handleSubmit(e: FormEvent) {
    e.preventDefault();
    setNotice("");

    const payload = {
      name: draft.name.trim(),
      slug: isEdit ? draft.slug.trim() || slug : draft.slug.trim() || undefined,
      tagline: draft.tagline.trim(),
      description: draft.description.trim(),
      price: Number(draft.price),
      compareAtPrice: draft.compareAtPrice.trim() ? Number(draft.compareAtPrice) : undefined,
      category: draft.category as Category,
      emoji: draft.emoji.trim() || "🎀",
      gradient: draft.gradient.trim(),
      rating: Number(draft.rating),
      reviews: Number(draft.reviews),
      badge: (draft.badge || undefined) as Product["badge"],
      featured: draft.featured,
      tags: draft.tags
        .split(",")
        .map((t) => t.trim())
        .filter(Boolean),
    };

    if (!payload.name || !Number.isFinite(payload.price) || payload.price < 0) {
      setNotice("Name and a valid price are required.");
      return;
    }

    setStatus("loading");
    try {
      const res = await fetch(isEdit ? `/api/products/${encodeURIComponent(slug as string)}` : "/api/products", {
        method: isEdit ? "PUT" : "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok) throw new Error(data.error ?? "Something went wrong.");
      router.push("/admin");
      router.refresh();
    } catch (err) {
      setNotice(err instanceof Error ? err.message : "Something went wrong.");
      setStatus("idle");
    }
  }

  if (isEdit && status === "loading") {
    return (
      <div className="dashed-card animate-pulse rounded-3xl bg-white/70 p-10 text-center font-display text-lg font-semibold text-pink-deep">
        Loading product… 🎀
      </div>
    );
  }

  if (isEdit && status === "error") {
    return (
      <div className="dashed-card rounded-3xl bg-white/70 p-10 text-center">
        <p className="font-display text-lg font-semibold text-pink-deep">Could not load this product 😢</p>
        <p className="mt-1 text-sm text-ink-soft">{notice}</p>
        <div className="mt-5 flex justify-center">
          <Button href="/admin" variant="ghost">Back to dashboard</Button>
        </div>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-8 rounded-[32px] border border-blush/50 bg-grad-card p-6 shadow-pop-lg sm:p-8">
      {notice && (
        <p className="rounded-2xl border-2 border-pink/40 bg-blush-soft px-4 py-3 text-sm font-semibold text-pink-dark">
          {notice}
        </p>
      )}

      <section className="flex flex-col gap-5">
        <h2 className="font-display text-2xl font-semibold text-pink-deep">Basics</h2>
        <div className="grid gap-4 sm:grid-cols-2">
          <label className="sm:col-span-2">
            <span className={labelCls}>Name *</span>
            <input required value={draft.name} onChange={(e) => set("name", e.target.value)} className={inputCls} placeholder="Strawberry Crush Bow" />
          </label>
          <label>
            <span className={labelCls}>Slug</span>
            <input value={draft.slug} onChange={(e) => set("slug", e.target.value)} className={inputCls} placeholder="auto from name" />
          </label>
          <label>
            <span className={labelCls}>Category</span>
            <select value={draft.category} onChange={(e) => set("category", e.target.value)} className={inputCls}>
              {categories.map((c) => (
                <option key={c.name} value={c.name}>{c.name}</option>
              ))}
            </select>
          </label>
          <label className="sm:col-span-2">
            <span className={labelCls}>Tagline</span>
            <input value={draft.tagline} onChange={(e) => set("tagline", e.target.value)} className={inputCls} placeholder="A tiny cutie for every day" />
          </label>
          <label className="sm:col-span-2">
            <span className={labelCls}>Description</span>
            <textarea value={draft.description} onChange={(e) => set("description", e.target.value)} rows={4} className={areaCls} placeholder="Tell the story of this bow…" />
          </label>
        </div>
      </section>

      <section className="flex flex-col gap-5">
        <h2 className="font-display text-2xl font-semibold text-pink-deep">Pricing</h2>
        <div className="grid gap-4 sm:grid-cols-2">
          <label>
            <span className={labelCls}>Price (₹) *</span>
            <input required type="number" min="0" step="1" value={draft.price} onChange={(e) => set("price", e.target.value)} className={inputCls} placeholder="499" />
          </label>
          <label>
            <span className={labelCls}>Compare-at price (₹)</span>
            <input type="number" min="0" step="1" value={draft.compareAtPrice} onChange={(e) => set("compareAtPrice", e.target.value)} className={inputCls} placeholder="649" />
          </label>
          <label>
            <span className={labelCls}>Badge</span>
            <select value={draft.badge} onChange={(e) => set("badge", e.target.value)} className={inputCls}>
              <option value="">None</option>
              <option value="Bestseller">Bestseller</option>
              <option value="New">New</option>
              <option value="Sale">Sale</option>
            </select>
          </label>
          <label>
            <span className={labelCls}>Tags</span>
            <input value={draft.tags} onChange={(e) => set("tags", e.target.value)} className={inputCls} placeholder="cute, gifting, handmade" />
          </label>
        </div>
      </section>

      <section className="flex flex-col gap-5">
        <h2 className="font-display text-2xl font-semibold text-pink-deep">Looks</h2>
        <div className="flex items-center gap-6">
          <span
            className="flex h-24 w-24 shrink-0 items-center justify-center rounded-[28px] text-5xl shadow-pop"
            style={{ background: draft.gradient || "linear-gradient(135deg, #ffe4ee 0%, #f8c8dc 100%)" }}
          >
            {draft.emoji || "🎀"}
          </span>
          <p className="text-sm font-semibold text-ink-soft">Live preview — the emoji and gradient you set above.</p>
        </div>
        <div className="grid gap-4 sm:grid-cols-2">
          <label>
            <span className={labelCls}>Emoji</span>
            <input value={draft.emoji} onChange={(e) => set("emoji", e.target.value)} className={inputCls} placeholder="🎀" />
          </label>
          <label>
            <span className={labelCls}>Gradient (CSS)</span>
            <input value={draft.gradient} onChange={(e) => set("gradient", e.target.value)} className={inputCls} placeholder="linear-gradient(135deg, #ffe4ee 0%, #f8c8dc 100%)" />
          </label>
        </div>
      </section>

      <section className="flex flex-col gap-5">
        <h2 className="font-display text-2xl font-semibold text-pink-deep">Reviews & flags</h2>
        <div className="grid gap-4 sm:grid-cols-2">
          <label>
            <span className={labelCls}>Rating (0–5)</span>
            <input type="number" min="0" max="5" step="0.1" value={draft.rating} onChange={(e) => set("rating", e.target.value)} className={inputCls} />
          </label>
          <label>
            <span className={labelCls}>Review count</span>
            <input type="number" min="0" step="1" value={draft.reviews} onChange={(e) => set("reviews", e.target.value)} className={inputCls} />
          </label>
        </div>
        <label className="flex cursor-pointer items-center gap-3">
          <input
            type="checkbox"
            checked={draft.featured}
            onChange={(e) => set("featured", e.target.checked)}
            className="h-5 w-5 accent-pink-dark"
          />
          <span className="font-display font-semibold text-pink-deep">Feature on the homepage</span>
        </label>
      </section>

      <div className="flex flex-wrap gap-4 border-t-2 border-dashed border-blush/60 pt-6">
        <Button type="submit" variant={isEdit ? "dark" : "primary"} disabled={status === "loading"}>
          {status === "loading" ? "Saving…" : isEdit ? "Save changes" : "Create product"}
        </Button>
        <Button href="/admin" variant="ghost">Cancel</Button>
      </div>
    </form>
  );
}
