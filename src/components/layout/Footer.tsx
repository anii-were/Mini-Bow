"use client";

import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import NewsletterForm from "./NewsletterForm";
import SocialLinks from "./SocialLinks";

const columns = [
  {
    title: "Shop",
    links: [
      { label: "All Bows", href: "/shop" },
      { label: "Classic Bows", href: "/shop?cat=Classic+Bows" },
      { label: "Party Bows", href: "/shop?cat=Party+Bows" },
      { label: "Hair Clips", href: "/shop?cat=Hair+Clips" },
      { label: "Gift Sets", href: "/shop?cat=Gift+Sets" },
      { label: "Stickers", href: "/shop?cat=Stickers" },
      { label: "Mystery", href: "/shop?cat=Mystery" },
    ],
  },
  {
    title: "Help",
    links: [
      { label: "Track Order", href: "/track-order" },
      { label: "Passport Rewards", href: "/rewards" },
      { label: "Shipping & Returns", href: "/contact" },
      { label: "Contact Us", href: "/contact" },
      { label: "FAQ", href: "/contact" },
    ],
  },
  {
    title: "Company",
    links: [
      { label: "About Us", href: "/about" },
      { label: "Wishlist", href: "/wishlist" },
      { label: "Login", href: "/login" },
      { label: "Admin", href: "/admin" },
    ],
  },
];

const payments = ["UPI", "Visa", "Mastercard", "RuPay", "Netbanking", "COD"];

export default function Footer() {
  const pathname = usePathname();

  if (pathname.startsWith("/admin")) return null;

  return (
    <footer className="mt-20 border-t-2 border-dashed border-blush/40 bg-grad-blush-soft">
      {/* newsletter band */}
      <div className="border-b border-blush/40 bg-dot-hearts">
        <div className="mx-auto flex max-w-7xl flex-col items-center gap-6 px-4 py-16 text-center sm:px-6 lg:px-8">
          <span className="animate-float inline-flex text-5xl" style={{ "--tilt": "-4deg" } as React.CSSProperties}>💌</span>
          <span className="inline-flex items-center gap-2 rounded-full border border-blush bg-white/80 px-4 py-1.5 text-xs font-bold uppercase tracking-widest text-pink-dark shadow-sticker">
            🎀 The bow besties club
          </span>
          <h3 className="font-display text-3xl font-semibold text-pink-deep sm:text-4xl">
            Get <span className="text-gold">10% off</span> your first order
          </h3>
          <p className="max-w-md text-ink-soft">
            Join the club for early access to new drops, secret sales and a welcome treat.
          </p>
          <NewsletterForm />
        </div>
      </div>

      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid gap-10 md:grid-cols-[1.4fr_1fr_1fr_1fr]">
          <div className="flex flex-col gap-4">
            <Link href="/" className="flex items-center gap-2.5">
              <span className="hover-wobble flex h-10 w-10 items-center justify-center overflow-hidden rounded-2xl shadow-sticker">
                <Image
                  src="/logo.png"
                  alt="Mini Bow logo"
                  width={40}
                  height={40}
                  className="h-full w-full object-cover"
                />
              </span>
              <span className="font-display text-2xl font-semibold text-pink-deep">
                Mini<span className="text-gold"> Bow</span>
              </span>
            </Link>
            <p className="max-w-xs text-sm leading-relaxed text-ink-soft">
              Handmade bows &amp; accessories made with a whole lot of love. Small bows, big
              smiles — for every little joy.
            </p>
            <SocialLinks />
          </div>

          {columns.map((col) => (
            <div key={col.title} className="flex flex-col gap-3">
              <h4 className="font-display text-lg font-semibold text-pink-deep">{col.title}</h4>
              {col.links.map((link) => (
                <Link
                  key={link.label}
                  href={link.href}
                  className="w-fit text-sm font-semibold text-ink-soft transition-all duration-200 hover:translate-x-0.5 hover:text-pink-dark"
                >
                  {link.label}
                </Link>
              ))}
            </div>
          ))}
        </div>

        <div className="mt-12 border-t border-blush/40 pt-6">
          <div className="flex flex-col items-center justify-between gap-4 text-xs font-semibold text-ink-soft sm:flex-row">
            <p>© {new Date().getFullYear()} Mini Bow. Made with 💗 in India.</p>
            <p className="flex items-center gap-2">
              Secure payments:
              <span className="flex flex-wrap items-center justify-center gap-1.5">
                {payments.map((p) => (
                  <span
                    key={p}
                    className="rounded-full bg-white px-3 py-1 font-bold text-pink-dark shadow-sticker"
                  >
                    {p}
                  </span>
                ))}
              </span>
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}
