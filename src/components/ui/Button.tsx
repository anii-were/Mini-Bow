import Link from "next/link";
import type { AnchorHTMLAttributes, ButtonHTMLAttributes, ReactNode } from "react";

type Variant = "primary" | "dark" | "gold" | "ghost" | "white";
type Size = "sm" | "md" | "lg";

const base =
  "pixel-btn select-none cursor-pointer";

const variants: Record<Variant, string> = {
  primary: "bg-blush text-bg border-blush-soft shadow-pop hover:shadow-pop-lg",
  dark: "bg-pink-dark text-white border-blush shadow-pop hover:shadow-pop-lg",
  gold: "bg-gold text-bg border-[#ffee55] shadow-pop hover:shadow-pop-lg",
  ghost: "bg-cream text-ink border-secondary hover:bg-card",
  white: "bg-card text-ink border-blush shadow-pop hover:shadow-pop-lg",
};

const sizes: Record<Size, string> = {
  sm: "px-4 py-2 text-[9px]",
  md: "px-6 py-3 text-[10px]",
  lg: "px-8 py-3.5 text-[11px]",
};

interface CommonProps {
  children?: ReactNode;
  variant?: Variant;
  size?: Size;
  className?: string;
}

interface ButtonAsButton extends CommonProps, ButtonHTMLAttributes<HTMLButtonElement> {
  href?: undefined;
}

interface ButtonAsLink extends CommonProps, AnchorHTMLAttributes<HTMLAnchorElement> {
  href: string;
}

export default function Button(props: ButtonAsButton | ButtonAsLink) {
  const { children, variant = "primary", size = "md", className = "", ...rest } = props;
  const cls = `${base} ${variants[variant]} ${sizes[size]} ${className}`;

  if (props.href !== undefined) {
    const { href, ...anchorRest } = props as ButtonAsLink;
    return (
      <Link href={href} className={cls} {...anchorRest}>
        {children}
      </Link>
    );
  }

  return (
    <button className={cls} {...(rest as ButtonHTMLAttributes<HTMLButtonElement>)}>
      {children}
    </button>
  );
}
