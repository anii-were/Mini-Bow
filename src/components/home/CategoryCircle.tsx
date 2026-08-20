import Link from "next/link";
import type { CategoryMeta } from "@/lib/types";

export default function CategoryCircle({ cat, index }: { cat: CategoryMeta; index: number }) {
  return (
    <Link
      href={`/shop?cat=${encodeURIComponent(cat.name)}`}
      className="group flex flex-col items-center gap-4"
    >
      <div
        className="cat-tile w-36 sm:w-44"
        style={{ background: cat.gradient }}
      >
        <div className="cat-inner">
          <span
            className="animate-bounce-soft inline-block text-5xl drop-shadow-sm sm:text-6xl"
            style={{ animationDelay: `${(index % 4) * 0.35}s` }}
          >
            {cat.emoji}
          </span>
        </div>
        <span className="cat-sparkle animate-twinkle">✦</span>
      </div>
      <span className="text-center">
        <span className="block font-display text-lg font-semibold leading-tight text-pink-deep transition-colors group-hover:text-pink-dark">
          {cat.name}
        </span>
        <span className="mt-1 block text-xs font-semibold text-ink-soft">{cat.blurb}</span>
      </span>
    </Link>
  );
}
