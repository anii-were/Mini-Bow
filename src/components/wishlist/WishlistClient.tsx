"use client";

import Button from "@/components/ui/Button";
import PageHero from "@/components/ui/PageHero";
import ProductCard from "@/components/ui/ProductCard";
import { useStore } from "@/lib/store";
import type { Product } from "@/lib/types";

interface WishlistClientProps {
  allProducts: Product[];
}

export default function WishlistClient({ allProducts }: WishlistClientProps) {
  const { wishlist, addToCart, pushToast } = useStore();
  const saved = allProducts.filter((p) => wishlist.includes(p.id));

  if (saved.length === 0) {
    return (
      <div className="bg-grad-blush-soft">
        <PageHero
          emoji="💗"
          eyebrow="Wishlist"
          title={
            <>
              No saved bows{" "}
              <span className="text-shimmer bg-gradient-to-r from-pink-dark via-pink to-gold bg-clip-text text-transparent">
                yet
              </span>
            </>
          }
          subtitle="Tap the little heart on anything you love and it'll wait for you right here."
        />
        <div className="flex justify-center pb-24">
          <Button href="/shop" size="lg">
            Find your favourites 🎀
          </Button>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-grad-blush-soft">
      <PageHero
        emoji="💗"
        eyebrow="Wishlist"
        title={
          <>
            Your{" "}
            <span className="text-shimmer bg-gradient-to-r from-pink-dark via-pink to-gold bg-clip-text text-transparent">
              wishlist
            </span>
          </>
        }
        subtitle={`${saved.length} saved ${saved.length === 1 ? "favourite" : "favourites"}`}
      >
        <button
          onClick={() => {
            saved.forEach((p) => addToCart(p, 1));
            pushToast("Everything moved to your cart", "🛍️");
          }}
          className="btn-pop shine-hover rounded-full bg-grad-gold px-7 py-3.5 font-display font-semibold text-white shadow-pop"
        >
          Add all to cart 🛍️
        </button>
      </PageHero>

      <div className="mx-auto max-w-7xl px-4 pb-16 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {saved.map((product, i) => (
            <ProductCard key={product.id} product={product} index={i} />
          ))}
        </div>
      </div>
    </div>
  );
}
