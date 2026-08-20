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
      <div className="mx-auto flex max-w-7xl flex-col items-center gap-5 px-4 py-14 text-center sm:px-6 sm:py-16 lg:px-8">
        {emoji && (
          <span className="animate-float inline-flex text-5xl sm:text-6xl" style={{ "--tilt": "-4deg" } as React.CSSProperties}>
            {emoji}
          </span>
        )}
        <span className="animate-pop-in inline-flex items-center gap-2 rounded-full border border-blush bg-white/80 px-4 py-1.5 text-xs font-bold uppercase tracking-widest text-pink-dark shadow-sticker">
          {eyebrow}
        </span>
        <h1 className="animate-pop-in font-display text-4xl font-semibold leading-tight text-pink-deep sm:text-5xl md:text-6xl">
          {title}
        </h1>
        {subtitle && (
          <p className="animate-pop-in max-w-xl text-lg text-ink-soft" style={{ animationDelay: "90ms" }}>
            {subtitle}
          </p>
        )}
        {children && (
          <div className="animate-pop-in mt-1" style={{ animationDelay: "160ms" }}>
            {children}
          </div>
        )}
        <span className="animate-twinkle absolute left-[7%] top-8 text-2xl text-gold" style={{ animationDelay: "0.4s" }}>✦</span>
        <span className="animate-twinkle absolute right-[9%] top-12 text-xl text-pink" style={{ animationDelay: "1.1s" }}>✧</span>
        <span className="animate-float absolute bottom-8 left-[12%] text-3xl opacity-40" style={{ "--tilt": "6deg" } as React.CSSProperties}>🎀</span>
        <span className="animate-float-rev absolute bottom-10 right-[13%] text-3xl opacity-40" style={{ "--tilt": "-8deg" } as React.CSSProperties}>💗</span>
      </div>
    </div>
  );
}
