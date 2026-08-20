import type { ReactNode } from "react";

interface AdminHeaderProps {
  title: ReactNode;
  subtitle?: string;
  actions?: ReactNode;
}

export default function AdminHeader({ title, subtitle, actions }: AdminHeaderProps) {
  return (
    <header className="mb-8 flex flex-wrap items-end justify-between gap-4">
      <div className="min-w-0">
        <span className="inline-flex items-center gap-1.5 rounded-full border border-blush bg-white/80 px-4 py-1.5 text-xs font-bold uppercase tracking-widest text-pink-dark shadow-sticker">
          🎀 Mini Bow HQ
        </span>
        <h1 className="mt-3 font-display text-3xl font-semibold text-pink-deep sm:text-4xl">
          {title}
        </h1>
        {subtitle && <p className="mt-2 max-w-lg text-sm text-ink-soft">{subtitle}</p>}
      </div>
      {actions && <div className="flex flex-wrap items-center gap-3">{actions}</div>}
    </header>
  );
}
