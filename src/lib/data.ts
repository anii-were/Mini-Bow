import { categories } from "./categories";
import { connectDb } from "./db";
import { ProductModel, toProduct } from "./models/Product";
import { seedProducts } from "./seed.mts";
import type { CategoryMeta, Product } from "./types";

export { categories as getCategories };

export async function getProducts(): Promise<Product[]> {
  const conn = await connectDb();
  if (!conn) return seedProducts;
  try {
    const docs = await ProductModel.find().sort({ createdAt: 1 });
    if (docs.length === 0) return seedProducts;
    return docs.map((doc) => toProduct(doc.toObject() as Parameters<typeof toProduct>[0]));
  } catch (err) {
    console.warn(`[mini-bow] Failed to load products: ${(err as Error).message}`);
    return seedProducts;
  }
}

export async function getProductBySlug(
  slug: string
): Promise<Product | undefined> {
  const conn = await connectDb();
  if (!conn) return seedProducts.find((p) => p.slug === slug);
  try {
    const doc = await ProductModel.findOne({ slug });
    if (!doc) return undefined;
    return toProduct(doc.toObject() as Parameters<typeof toProduct>[0]);
  } catch (err) {
    console.warn(`[mini-bow] Failed to load product ${slug}: ${(err as Error).message}`);
    return seedProducts.find((p) => p.slug === slug);
  }
}

export async function getFeaturedProducts(): Promise<Product[]> {
  const products = await getProducts();
  const featured = products.filter((p) => p.featured);
  return featured.length > 0 ? featured : products.slice(0, 8);
}

export function getSeedCategories(): CategoryMeta[] {
  return categories;
}
