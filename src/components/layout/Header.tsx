"use client";

import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { useStore } from "@/lib/store";

const navLinks = [
  { label: "Home", href: "/" },
  { label: "Shop", href: "/shop" },
  { label: "Rewards", href: "/rewards" },
  { label: "About", href: "/about" },
  { label: "Contact", href: "/contact" },
];

const tickerItems = [
  "FREE SHIPPING OVER RS.999",
  "NEW DROPS WEEKLY",
  "HANDMADE WITH LOVE",
  "EASY 7-DAY RETURNS",
];

const categories: { label: string; href: string }[] = [
  { label: "ALL", href: "/shop" },
  { label: "CLASSIC BOWS", href: "/shop?cat=Classic+Bows" },
  { label: "PARTY BOWS", href: "/shop?cat=Party+Bows" },
  { label: "HAIR CLIPS", href: "/shop?cat=Hair+Clips" },
  { label: "GIFT SETS", href: "/shop?cat=Gift+Sets" },
  { label: "STICKERS", href: "/shop?cat=Stickers" },
  { label: "MYSTERY", href: "/shop?cat=Mystery" },
  { label: "MYSTERY CUPS", href: "/shop?cat=Mystery&tag=cup" },
  { label: "COLOUR SCOOPS", href: "/shop?cat=Mystery&tag=colour" },
  { label: "ENVELOPES", href: "/shop?cat=Mystery&tag=envelope" },
];

export default function Header() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const { cartCount, wishlistCount } = useStore();

  if (pathname.startsWith("/admin")) return null;

  const ticker = [...tickerItems, ...tickerItems];

  return (
    <>
      {/* 8-bit ticker */}
      <div className="bg-pink-dark overflow-hidden py-1.5 text-bg">
        <div className="animate-marquee pause-on-hover flex w-max gap-8 whitespace-nowrap pr-8 text-[10px] font-bold uppercase tracking-widest" style={{ fontFamily: "var(--font-display)" }}>
          {ticker.map((item, i) => (
            <span key={i} className="flex items-center gap-8">
              {item} <span className="text-gold">★</span>
            </span>
          ))}
        </div>
      </div>

      {/* sticky pixel header */}
      <header className="sticky top-0 z-50 border-b-4 border-blush bg-cream">
        <div className="mx-auto flex h-14 max-w-7xl items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
          {/* logo */}
          <Link href="/" className="flex items-center gap-2.5 shrink-0">
            <Image
              src="/logo.png"
              alt="Mini Bow"
              width={36}
              height={36}
              className="border-2 border-blush"
              priority
            />
            <span
              className="hidden text-[11px] font-bold text-blush sm:block"
              style={{ fontFamily: "var(--font-display)" }}
            >
              MINI BOW
            </span>
          </Link>

          {/* desktop nav */}
          <nav className="hidden items-center gap-1 md:flex">
            {navLinks.map((link) => {
              const active = link.href === "/" ? pathname === "/" : pathname.startsWith(link.href);
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  className={`squish px-3 py-2 text-[10px] font-bold uppercase tracking-wider transition-colors ${
                    active
                      ? "bg-blush text-bg border-2 border-blush-soft"
                      : "text-ink hover:bg-blush/20 border-2 border-transparent"
                  }`}
                  style={{ fontFamily: "var(--font-display)" }}
                >
                  {link.label}
                </Link>
              );
            })}
          </nav>

          {/* actions */}
          <div className="flex items-center gap-1.5">
            <Link
              href="/wishlist"
              className="squish relative flex h-9 w-9 items-center justify-center border-2 border-secondary bg-card text-ink hover:border-blush"
            >
              ♡
              {wishlistCount > 0 && (
                <span className="absolute -right-1.5 -top-1.5 flex h-4 w-4 items-center justify-center bg-blush text-[8px] font-bold text-bg">
                  {wishlistCount}
                </span>
              )}
            </Link>
            <Link
              href="/cart"
              className="squish relative flex h-9 w-9 items-center justify-center border-2 border-secondary bg-card text-ink hover:border-blush"
            >
              🛒
              {cartCount > 0 && (
                <span className="absolute -right-1.5 -top-1.5 flex h-4 w-4 items-center justify-center bg-gold text-[8px] font-bold text-bg">
                  {cartCount}
                </span>
              )}
            </Link>

            {/* mobile toggle */}
            <button
              onClick={() => setOpen(!open)}
              className="squish flex h-9 w-9 items-center justify-center border-2 border-secondary bg-card text-ink md:hidden"
              aria-label="Toggle menu"
            >
              {open ? "✕" : "☰"}
            </button>
          </div>
        </div>

        {/* mobile menu */}
        {open && (
          <div className="border-t-2 border-blush bg-cream p-4 md:hidden">
            <nav className="flex flex-col gap-1">
              {navLinks.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  onClick={() => setOpen(false)}
                  className="px-3 py-2 text-[10px] font-bold uppercase tracking-wider text-ink hover:bg-blush/20"
                  style={{ fontFamily: "var(--font-display)" }}
                >
                  {link.label}
                </Link>
              ))}
            </nav>
            <div className="mt-3 flex flex-wrap gap-1.5">
              {categories.map((cat) => (
                <Link
                  key={cat.href}
                  href={cat.href}
                  onClick={() => setOpen(false)}
                  className="category-pill"
                >
                  {cat.label}
                </Link>
              ))}
            </div>
            <Link
              href="/login"
              onClick={() => setOpen(false)}
              className="pixel-btn mt-3 w-full justify-center bg-blush border-blush-soft text-bg"
            >
              SIGN IN
            </Link>
          </div>
        )}
      </header>

      {/* desktop category strip */}
      <div className="hidden border-b-2 border-secondary bg-card/80 md:block">
        <div className="mx-auto max-w-7xl">
          <div className="no-scrollbar flex gap-2 overflow-x-auto px-4 py-2.5 sm:px-6 lg:px-8">
            {categories.map((cat) => (
              <Link key={cat.href} href={cat.href} className="category-pill">
                {cat.label}
              </Link>
            ))}
          </div>
        </div>
      </div>
    </>
  );
}
