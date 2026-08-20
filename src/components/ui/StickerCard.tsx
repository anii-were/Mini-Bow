import Link from "next/link";
import { formatPrice } from "@/lib/format";
import type { Product } from "@/lib/types";
import Reveal from "./Reveal";

interface StickerCardProps {
  product: Product;
  index?: number;
}

export default function StickerCard({ product, index = 0 }: StickerCardProps) {
  return (
    <Reveal delay={(index % 4) * 80} className="flex justify-center">
      <Link href={`/shop/${product.slug}`} className="group flex flex-col items-center gap-3">
        <div className="relative flex h-36 w-36 items-center justify-center overflow-hidden border-3 border-blush bg-card transition-all duration-200 group-hover:-translate-y-1 sm:h-44 sm:w-44">
          {product.image ? (
            /* eslint-disable-next-line @next/next/no-img-element */
            <img src={product.image} alt={product.name} className="h-full w-full object-cover" style={{ imageRendering: "auto" }} />
          ) : (
            <div
              className="flex h-full w-full items-center justify-center"
              style={{ background: product.gradient || "var(--color-cream)" }}
            >
              <span
                className="animate-float select-none text-5xl sm:text-6xl"
                style={{ "--tilt": "0deg" } as React.CSSProperties}
              >
                {product.emoji}
              </span>
            </div>
          )}
          {/* pixel corner markers */}
          <div className="absolute left-1.5 top-1.5 h-1.5 w-1.5 bg-gold" />
          <div className="absolute right-1.5 top-1.5 h-1.5 w-1.5 bg-gold" />
          <div className="absolute bottom-1.5 left-1.5 h-1.5 w-1.5 bg-gold" />
          <div className="absolute bottom-1.5 right-1.5 h-1.5 w-1.5 bg-gold" />
          {/* scanline overlay */}
          <div className="pointer-events-none absolute inset-0 bg-[repeating-linear-gradient(0deg,transparent_0px,transparent_2px,rgba(0,0,0,0.03)_2px,rgba(0,0,0,0.03)_4px)]" />
        </div>
        <div className="text-center">
          <h3 className="font-display text-[10px] leading-snug text-ink transition-colors group-hover:text-blush">
            {product.name}
          </h3>
          <span className="text-sm font-bold text-gold">{formatPrice(product.price)}</span>
        </div>
      </Link>
    </Reveal>
  );
}
