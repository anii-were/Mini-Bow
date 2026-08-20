import mongoose, { model, models, Schema } from "mongoose";
import type { Product } from "@/lib/types";

const productSchema = new Schema(
  {
    slug: { type: String, required: true, unique: true, index: true },
    name: { type: String, required: true },
    tagline: { type: String, default: "" },
    description: { type: String, default: "" },
    price: { type: Number, required: true, min: 0 },
    compareAtPrice: { type: Number, min: 0 },
    category: { type: String, required: true },
    emoji: { type: String, default: "🎀" },
    gradient: {
      type: String,
      default: "linear-gradient(135deg, #ffe4ee 0%, #f8c8dc 100%)",
    },
    image: { type: String },
    rating: { type: Number, default: 4.8, min: 0, max: 5 },
    reviews: { type: Number, default: 0, min: 0 },
    badge: {
      type: String,
      enum: ["Bestseller", "New", "Sale", null],
      default: null,
    },
    featured: { type: Boolean, default: false },
    tags: { type: [String], default: [] },
  },
  { timestamps: true }
);

export const ProductModel =
  (models.Product as typeof mongoose.Model) ?? model("Product", productSchema);

interface ProductDoc {
  _id: unknown;
  slug: string;
  name: string;
  tagline: string;
  description: string;
  price: number;
  compareAtPrice?: number;
  category: string;
  emoji: string;
  gradient: string;
  image?: string;
  rating: number;
  reviews: number;
  badge?: "Bestseller" | "New" | "Sale" | null;
  featured: boolean;
  tags: string[];
}

export function toProduct(doc: ProductDoc): Product {
  return {
    id: String(doc._id),
    slug: doc.slug,
    name: doc.name,
    tagline: doc.tagline,
    description: doc.description,
    price: doc.price,
    compareAtPrice: doc.compareAtPrice,
    category: doc.category as Product["category"],
    emoji: doc.emoji,
    gradient: doc.gradient,
    image: doc.image,
    rating: doc.rating,
    reviews: doc.reviews,
    badge: doc.badge ?? undefined,
    featured: doc.featured,
    tags: doc.tags,
  };
}
