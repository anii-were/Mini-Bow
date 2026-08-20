import type { MetadataRoute } from "next";
import { seedProducts } from "@/lib/seed.mts";
import { SITE_URL } from "@/lib/site";

type ChangeFrequency =
  | "always"
  | "hourly"
  | "daily"
  | "weekly"
  | "monthly"
  | "yearly"
  | "never";

const STATIC_PAGES: { path: string; changeFrequency: ChangeFrequency; priority: number }[] = [
  { path: "", changeFrequency: "daily", priority: 1 },
  { path: "/shop", changeFrequency: "daily", priority: 0.9 },
  { path: "/rewards", changeFrequency: "weekly", priority: 0.7 },
  { path: "/about", changeFrequency: "monthly", priority: 0.6 },
  { path: "/contact", changeFrequency: "monthly", priority: 0.6 },
  { path: "/track-order", changeFrequency: "monthly", priority: 0.4 },
  { path: "/wishlist", changeFrequency: "monthly", priority: 0.4 },
];

export default function sitemap(): MetadataRoute.Sitemap {
  const today = new Date();
  const pages: MetadataRoute.Sitemap = STATIC_PAGES.map((p) => ({
    url: `${SITE_URL}${p.path}`,
    lastModified: today,
    changeFrequency: p.changeFrequency,
    priority: p.priority,
  }));
  const productPages: MetadataRoute.Sitemap = seedProducts.map((p) => ({
    url: `${SITE_URL}/shop/${p.slug}`,
    lastModified: today,
    changeFrequency: "monthly",
    priority: 0.8,
  }));
  return [...pages, ...productPages];
}
