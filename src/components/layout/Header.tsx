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
  "🎀 Free shipping over ₹999",
  "✨ New cute drops weekly",
  "💖 Handmade with love",
  "🌟 Easy 7-day returns",
];

const categories: { label: string; href: string }[] = [
  { label: "✨ All", href: "/shop" },
  { label: "🎀 Classic Bows", href: "/shop?cat=Classic+Bows" },
  { label: "🎉 Party Bows", href: "/shop?cat=Party+Bows" },
  { label: "🩷 Hair Clips", href: "/shop?cat=Hair+Clips" },
  { label: "🎁 Gift Sets", href: "/shop?cat=Gift+Sets" },
  { label: "🏷️ Stickers", href: "/shop?cat=Stickers" },
  { label: "🔮 Mystery", href: "/shop?cat=Mystery" },
  { label: "🥤 Mystery Cups", href: "/shop?cat=Mystery&tag=cup" },
  { label: "🎨 Colour Scoops", href: "/shop?cat=Mystery&tag=colour" },
  { label: "💌 Envelopes", href: "/shop?cat=Mystery&tag=envelope" },
];

export default function Header() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const { cartCount, wishlistCount } = useStore();

  if (pathname.startsWith("/admin")) return null;

  const ticker = [...tickerItems, ...tickerItems];

  return (
    <>
      {/* announcement marquee */}
      <div className="bg-grad-button-dark relative overflow-hidden py-2 text-white">
        <div className="animate-marquee pause-on-hover flex w-max gap-10 whitespace-nowrap pr-10 text-xs font-bold uppercase tracking-widest">
          {ticker.map((item, i) => (
            <span key={i} className="flex items-center gap-10">
              {item} <span className="opacity-60">✦</span>
            </span>
          ))}
        </div>
      </div>

      {/* sticky main header */}
      <header className="sticky top-0 z-50 border-b border-blush/40 bg-cream/90 backdrop-blur-md">
        <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
          {/* logo */}
          <Link href="/" className="group flex items-center gap-2.5">
            <span className="hover-wobble flex h-10 w-10 items-center justify-center overflow-hidden rounded-2xl shadow-sticker">
              <Image
                src="/logo.png"
                alt="Mini Bow logo"
                width={40}
                height={40}
                className="h-full w-full object-cover"
                priority
              />
            </span>
            <span className="font-display text-2xl font-semibold tracking-tight text-pink-deep">
              Mini<span className="text-gold"> Bow</span>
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
                  className={`squish relative rounded-full px-4 py-2 text-sm font-bold transition-colors ${
                    active
                      ? "animate-pop-in bg-blush/50 text-pink-deep"
                      : "text-ink hover:bg-blush/25 hover:text-pink-deep"
                  }`}
                >
                  {link.label}
                  {active && (
                    <span className="absolute -bottom-0.5 left-1/2 h-1.5 w-1.5 -translate-x-1/2 rounded-full bg-gold" />
                  )}
                </Link>
              );
            })}
          </nav>

          {/* actions */}
          <div className="flex items-center gap-1.5 sm:gap-2">
            <Link
              href="/shop"
              aria-label="Search products"
              className="squish flex h-10 w-10 items-center justify-center rounded-full text-lg text-pink-deep hover:bg-blush/40"
            >
              🔍
            </Link>
            <Link
              href="/wishlist"
              aria-label="Wishlist"
              className="squish relative hidden h-10 w-10 items-center justify-center rounded-full text-lg text-pink-deep hover:bg-blush/40 sm:flex"
            >
              💗
              {wishlistCount > 0 && (
                <span
                  key={wishlistCount}
                  className="animate-pop-in absolute -right-0.5 -top-0.5 flex h-5 min-w-5 items-center justify-center rounded-full bg-pink px-1 text-[11px] font-extrabold text-white shadow-sticker"
                >
                  {wishlistCount}
                </span>
              )}
            </Link>
            <Link
              href="/cart"
              aria-label="Cart"
              className="squish relative flex h-10 w-10 items-center justify-center rounded-full text-lg text-pink-deep hover:bg-blush/40"
            >
              🛍️
              {cartCount > 0 && (
                <span
                  key={cartCount}
                  className="animate-pop-in absolute -right-0.5 -top-0.5 flex h-5 min-w-5 items-center justify-center rounded-full bg-pink px-1 text-[11px] font-extrabold text-white shadow-sticker"
                >
                  {cartCount}
                </span>
              )}
            </Link>
            <Link
              href="/login"
              aria-label="Account"
              className="squish hidden h-10 w-10 items-center justify-center rounded-full text-lg text-pink-deep hover:bg-blush/40 md:flex"
            >
              🧸
            </Link>

            {/* mobile menu toggle */}
            <button
              onClick={() => setOpen((o) => !o)}
              aria-label="Toggle menu"
              aria-expanded={open}
              className="squish flex h-10 w-10 items-center justify-center rounded-full bg-blush/40 text-pink-deep md:hidden"
            >
              {open ? "✕" : "☰"}
            </button>
          </div>
        </div>

        {/* mobile menu */}
        {open && (
          <nav className="border-t border-blush/40 bg-cream px-4 pb-4 pt-2 md:hidden">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => setOpen(false)}
                className="flex items-center justify-between rounded-2xl px-4 py-3 font-display text-lg font-semibold text-pink-deep transition-all duration-200 hover:translate-x-1 hover:bg-blush/30"
              >
                {link.label}
                <span className="text-sm opacity-50">→</span>
              </Link>
            ))}
            <p className="px-4 pb-1 pt-4 text-[11px] font-bold uppercase tracking-widest text-ink-soft">
              Shop by category
            </p>
            <div className="flex flex-wrap gap-2 px-4 pb-2">
              {categories.map((cat) => (
                <Link
                  key={cat.label}
                  href={cat.href}
                  onClick={() => setOpen(false)}
                  className="category-pill !px-3.5 !py-1.5 !text-xs"
                >
                  {cat.label}
                </Link>
              ))}
            </div>
            <Link
              href="/login"
              onClick={() => setOpen(false)}
              className="mt-2 flex items-center justify-center gap-2 rounded-full bg-grad-button py-3 font-bold text-white shadow-pop"
            >
              🧸 Sign in / Join
            </Link>
          </nav>
        )}
      </header>

      {/* category strip (Miniso-style) */}
      <div className="relative z-40 border-b border-blush/40 bg-white/80 py-2.5 shadow-[0_6px_16px_-12px_rgba(184,107,137,0.4)]">
        <div className="mx-auto max-w-7xl overflow-x-auto px-4 sm:px-6 lg:px-8 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
          <div className="flex w-max items-center gap-2.5">
            {categories.map((cat) => (
              <Link key={cat.label} href={cat.href} className="category-pill">
                {cat.label}
              </Link>
            ))}
          </div>
        </div>
      </div>
    </>
  );
}
