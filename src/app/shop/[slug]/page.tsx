import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import ProductBuyPanel from "@/components/shop/ProductBuyPanel";
import ProductArt from "@/components/ui/ProductArt";
import ProductCard from "@/components/ui/ProductCard";
import Reveal from "@/components/ui/Reveal";
import SectionTitle from "@/components/ui/SectionTitle";
import { getProductBySlug, getProducts } from "@/lib/data";

export const dynamic = "force-dynamic";

interface Props {
  params: Promise<{ slug: string }>;
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const product = await getProductBySlug(slug);
  if (!product) return { title: "Product not found" };
  return {
    title: product.name,
    description: product.description,
  };
}

export default async function ProductPage({ params }: Props) {
  const { slug } = await params;
  const product = await getProductBySlug(slug);
  if (!product) notFound();

  const allProducts = await getProducts();
  const related = allProducts
    .filter((p) => p.category === product.category && p.id !== product.id)
    .slice(0, 4);

  return (
    <div className="bg-grad-blush-soft">
      {/* breadcrumb */}
      <div className="mx-auto max-w-7xl px-4 pt-6 sm:px-6 lg:px-8">
        <nav className="flex flex-wrap items-center gap-2 text-sm font-bold text-ink-soft">
          <Link href="/" className="transition-colors hover:text-pink-dark">
            Home
          </Link>
          <span aria-hidden>›</span>
          <Link href="/shop" className="transition-colors hover:text-pink-dark">
            Shop
          </Link>
          <span aria-hidden>›</span>
          <Link
            href={`/shop?cat=${encodeURIComponent(product.category)}`}
            className="transition-colors hover:text-pink-dark"
          >
            {product.category}
          </Link>
          <span aria-hidden>›</span>
          <span className="truncate text-pink-deep">{product.name}</span>
        </nav>
      </div>

      <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
        <div className="grid gap-10 lg:grid-cols-2 lg:gap-16">
          {/* art */}
          <Reveal>
            <div className="shine-hover sticky top-28 rounded-[36px] border border-blush/50 bg-white/70 p-3 shadow-pop-lg transition-transform duration-300 hover:-translate-y-1 hover:shadow-pop-lg">
              <ProductArt
                emoji={product.emoji}
                gradient={product.gradient}
                image={product.image}
                size="lg"
                className="aspect-square w-full rounded-[28px]"
              />
              {product.badge && (
                <span className="animate-wiggle absolute left-6 top-6 z-10 rounded-full bg-grad-gold px-4 py-1.5 text-xs font-extrabold uppercase tracking-wide text-white shadow-sticker">
                  {product.badge}
                </span>
              )}
            </div>
          </Reveal>

          {/* info */}
          <div className="flex flex-col gap-5">
            <div className="animate-pop-in flex items-center gap-2">
              <span className="rounded-full bg-blush/50 px-3 py-1 text-xs font-bold uppercase tracking-widest text-pink-deep">
                {product.category}
              </span>
              {product.tags.slice(0, 3).map((t) => (
                <Link
                  key={t}
                  href={`/shop?tag=${encodeURIComponent(t)}`}
                  className="rounded-full border border-blush bg-white px-3 py-1 text-xs font-bold text-pink-dark transition-colors hover:bg-blush/30"
                >
                  #{t}
                </Link>
              ))}
            </div>

            <h1
              className="animate-pop-in font-display text-4xl font-semibold leading-tight text-pink-deep sm:text-5xl"
              style={{ animationDelay: "70ms" }}
            >
              {product.name}
            </h1>
            <p
              className="animate-pop-in text-lg font-semibold text-ink-soft"
              style={{ animationDelay: "140ms" }}
            >
              {product.tagline}
            </p>

            <div
              className="animate-pop-in flex items-center gap-2 text-lg"
              style={{ animationDelay: "200ms" }}
            >
              <span className="text-gold">
                {"★★★★★".slice(0, Math.round(product.rating)).padEnd(5, "☆")}
              </span>
              <span className="text-sm font-bold text-ink">
                {product.rating} · {product.reviews} reviews
              </span>
            </div>

            <p
              className="animate-pop-in max-w-lg leading-relaxed text-ink"
              style={{ animationDelay: "260ms" }}
            >
              {product.description}
            </p>

            <div className="h-px w-full bg-blush/50" />

            <ProductBuyPanel product={product} />

            <div
              className="animate-pop-in mt-2 flex items-center gap-2 rounded-2xl bg-blush/25 px-4 py-3 text-sm font-semibold text-pink-deep"
              style={{ animationDelay: "320ms" }}
            >
              <span className="animate-heartbeat inline-block text-lg">💗</span>
              Handmade with love · Packed in a gift-ready box
            </div>
          </div>
        </div>
      </div>

      {/* related */}
      {related.length > 0 && (
        <section className="band-soft border-t-2 border-dashed border-blush/40 py-24">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <Reveal>
              <SectionTitle
                eyebrow="Pairs perfectly"
                title={
                  <>
                    You may also{" "}
                    <span className="text-shimmer bg-gradient-to-r from-pink-dark via-pink to-gold bg-clip-text text-transparent">
                      love
                    </span>
                  </>
                }
                subtitle={`More ${product.category.toLowerCase()} cuties to make your cart blush.`}
              />
            </Reveal>
            <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
              {related.map((p, i) => (
                <ProductCard key={p.id} product={p} index={i} />
              ))}
            </div>
          </div>
        </section>
      )}
    </div>
  );
}
