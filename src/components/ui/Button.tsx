import Link from "next/link";
import type { AnchorHTMLAttributes, ButtonHTMLAttributes, ReactNode } from "react";

type Variant = "primary" | "dark" | "gold" | "ghost" | "white";
type Size = "sm" | "md" | "lg";

const base =
  "btn-pop shine-hover inline-flex items-center justify-center gap-2 rounded-full font-display font-semibold tracking-wide select-none cursor-pointer";

const variants: Record<Variant, string> = {
  primary:
    "bg-grad-button text-white shadow-pop hover:shadow-pop-lg",
  dark: "bg-grad-button-dark text-white shadow-pop hover:shadow-pop-lg",
  gold: "bg-grad-gold text-white shadow-pop hover:shadow-pop-lg",
  ghost:
    "bg-white/70 text-pink-dark border-2 border-blush backdrop-blur-sm hover:bg-white",
  white:
    "bg-white text-pink-dark shadow-pop hover:shadow-pop-lg",
};

const sizes: Record<Size, string> = {
  sm: "px-5 py-2.5 text-sm",
  md: "px-7 py-3.5 text-base",
  lg: "px-9 py-4 text-lg",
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
