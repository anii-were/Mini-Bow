import type { ReactNode } from "react";

interface PageHeroProps {
  eyebrow: string;
  title: ReactNode;
  subtitle?: string;
  emoji?: string;
  children?: ReactNode;
}

export default function PageHero({ eyebrow, title, subtitle, emoji, children }: PageHeroProps) {
  return (
    <div className="page-hero">
      <div className="mx-auto flex max-w-7xl flex-col items-center gap-4 px-4 py-12 text-center sm:px-6 sm:py-14 lg:px-8">
        {emoji && (
          <span className="animate-float inline-flex text-4xl sm:text-5xl" style={{ "--tilt": "0deg" } as React.CSSProperties}>
            {emoji}
          </span>
        )}
        <span className="animate-pop-in inline-flex items-center gap-2 border-2 border-blush bg-card px-4 py-1.5 text-[9px] font-bold uppercase tracking-widest text-blush">
          {eyebrow}
        </span>
        <h1 className="animate-pop-in font-display text-2xl leading-relaxed text-ink sm:text-3xl md:text-4xl">
          {title}
        </h1>
        {subtitle && (
          <p className="animate-pop-in max-w-xl text-lg text-ink-soft" style={{ animationDelay: "80ms" }}>
            {subtitle}
          </p>
        )}
        {children && (
          <div className="animate-pop-in mt-1" style={{ animationDelay: "150ms" }}>
            {children}
          </div>
        )}
        {/* pixel star decorations */}
        <span className="absolute left-[8%] top-8 text-gold" style={{ animationDelay: "0.4s" }}>★</span>
        <span className="absolute right-[10%] top-10 text-blush" style={{ animationDelay: "1.1s" }}>✦</span>
      </div>
    </div>
  );
}
