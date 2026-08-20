import type { Metadata } from "next";
import ShopGrid from "@/components/shop/ShopGrid";
import PageHero from "@/components/ui/PageHero";
import { getProducts } from "@/lib/data";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Shop",
  description: "Browse all the cute bows, hair clips and gift sets at Mini Bow.",
};

export default async function ShopPage(props: PageProps<"/shop">) {
  const searchParams = await props.searchParams;
  const cat = typeof searchParams.cat === "string" ? searchParams.cat : "";
  const tag = typeof searchParams.tag === "string" ? searchParams.tag : "";
  const products = await getProducts();

  return (
    <div className="bg-grad-blush-soft">
      <PageHero
        emoji="🛍️"
        eyebrow={`${products.length} cute designs & counting`}
        title={
          <>
            Shop <span className="text-shimmer bg-gradient-to-r from-pink-dark via-pink to-gold bg-clip-text text-transparent">all the bows</span>
          </>
        }
        subtitle="Every piece is handmade with love and ships in adorable packaging."
      />

      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <ShopGrid products={products} initialCategory={cat} initialTag={tag} />
      </div>
    </div>
  );
}
