import Link from "next/link";
import { formatPrice } from "@/lib/format";
import type { Product } from "@/lib/types";
import Reveal from "./Reveal";

const rotations = ["-rotate-6", "rotate-3", "-rotate-3", "rotate-6"];

interface StickerCardProps {
  product: Product;
  index?: number;
}

export default function StickerCard({ product, index = 0 }: StickerCardProps) {
  return (
    <Reveal delay={(index % 4) * 90} className="flex justify-center">
      <Link href={`/shop/${product.slug}`} className="group flex flex-col items-center gap-4">
        <div
          className={`relative flex h-36 w-36 items-center justify-center overflow-hidden rounded-[32px] shadow-pop-lg transition-all duration-300 group-hover:-translate-y-2 group-hover:rotate-0 group-hover:scale-105 sm:h-44 sm:w-44 ${rotations[index % 4]}`}
        >
          {product.image ? (
            /* eslint-disable-next-line @next/next/no-img-element */
            <img src={product.image} alt={product.name} className="h-full w-full object-cover" />
          ) : (
            <div
              className="flex h-full w-full items-center justify-center"
              style={{ background: product.gradient }}
            >
              <span
                className="animate-float select-none text-6xl sm:text-7xl"
                style={{ "--tilt": "0deg" } as React.CSSProperties}
              >
                {product.emoji}
              </span>
            </div>
          )}
          {/* die-cut rings */}
          <div className="pointer-events-none absolute inset-2.5 rounded-3xl border-2 border-dashed border-white/70" />
          <div className="pointer-events-none absolute -inset-2 rounded-[40px] border-2 border-white/40 shadow-sticker" />
          {/* shine */}
          <div className="pointer-events-none absolute -top-6 left-8 h-10 w-16 rotate-[-20deg] rounded-full bg-white/40 blur-md" />
          <span
            className="animate-twinkle absolute left-4 top-4 text-lg text-white drop-shadow"
            style={{ animationDelay: "0.6s" }}
          >
            ✦
          </span>
          <span
            className="animate-twinkle absolute bottom-4 right-4 text-sm text-white drop-shadow"
            style={{ animationDelay: "1.3s" }}
          >
            ✨
          </span>
        </div>
        <div className="text-center">
          <h3 className="font-display text-lg font-semibold text-pink-deep transition-colors group-hover:text-pink-dark">
            {product.name}
          </h3>
          <span className="text-sm font-bold text-gold">{formatPrice(product.price)}</span>
        </div>
      </Link>
    </Reveal>
  );
}
