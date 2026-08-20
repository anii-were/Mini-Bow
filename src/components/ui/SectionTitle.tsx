import type { ReactNode } from "react";

interface SectionTitleProps {
  eyebrow: string;
  title: ReactNode;
  subtitle?: string;
  align?: "center" | "left";
}

export default function SectionTitle({
  eyebrow,
  title,
  subtitle,
  align = "center",
}: SectionTitleProps) {
  const alignCls = align === "center" ? "text-center items-center" : "text-left items-start";
  return (
    <div className={`flex flex-col gap-4 ${alignCls}`}>
      <span className="inline-flex w-fit items-center gap-1.5 rounded-full border border-blush bg-white/80 px-4 py-1.5 text-xs font-bold uppercase tracking-widest text-pink-dark shadow-sticker">
        {eyebrow}
      </span>
      <h2 className="font-display text-3xl font-semibold leading-tight text-pink-deep sm:text-4xl md:text-5xl">
        {title}
      </h2>
      {subtitle && (
        <p className={`max-w-xl text-base text-ink-soft sm:text-lg ${align === "center" ? "mx-auto" : ""}`}>
          {subtitle}
        </p>
      )}
    </div>
  );
}
