import type { ReactNode } from "react";

interface SectionTitleProps {
  eyebrow: string;
  title: ReactNode;
  subtitle?: string;
  align?: "center" | "left";
}

export default function SectionTitle({ eyebrow, title, subtitle, align = "center" }: SectionTitleProps) {
  const wrapper = align === "center" ? "text-center mx-auto" : "text-left";
  return (
    <div className={`${wrapper} max-w-2xl mb-8`}>
      <span className="inline-flex items-center gap-2 border-2 border-blush bg-card px-3 py-1 text-[9px] font-bold uppercase tracking-widest text-blush">
        {eyebrow}
      </span>
      <h2 className="mt-4 font-display text-xl leading-relaxed text-ink sm:text-2xl">
        {title}
      </h2>
      {subtitle && (
        <p className="mt-3 text-base text-ink-soft">{subtitle}</p>
      )}
    </div>
  );
}
