"use client";

import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import NewsletterForm from "./NewsletterForm";
import SocialLinks from "./SocialLinks";

const columns = [
  {
    title: "SHOP",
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
    title: "HELP",
    links: [
      { label: "Track Order", href: "/track-order" },
      { label: "Passport Rewards", href: "/rewards" },
      { label: "Shipping & Returns", href: "/contact" },
      { label: "Contact Us", href: "/contact" },
      { label: "FAQ", href: "/contact" },
    ],
  },
  {
    title: "COMPANY",
    links: [
      { label: "About Us", href: "/about" },
      { label: "Wishlist", href: "/wishlist" },
      { label: "Login", href: "/login" },
      { label: "Admin", href: "/admin" },
    ],
  },
];

const payments = ["UPI", "Visa", "Mastercard", "RuPay", "COD"];

export default function Footer() {
  const pathname = usePathname();

  if (pathname.startsWith("/admin")) return null;

  return (
    <footer className="mt-16 border-t-4 border-blush bg-cream">
      {/* newsletter band */}
      <div className="bg-dot-hearts border-b-2 border-secondary">
        <div className="mx-auto flex max-w-7xl flex-col items-center gap-4 px-4 py-12 text-center sm:px-6 lg:px-8">
          <span className="animate-float inline-flex text-4xl">★</span>
          <span className="inline-flex items-center gap-2 border-2 border-gold bg-card px-3 py-1 text-[9px] font-bold uppercase tracking-widest text-gold">
            THE BOW BESTIES CLUB
          </span>
          <h3 className="font-display text-lg text-ink sm:text-xl">
            Get <span className="text-gold">10% OFF</span> your first order
          </h3>
          <NewsletterForm />
        </div>
      </div>

      {/* footer grid */}
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid gap-8 md:grid-cols-[1.4fr_1fr_1fr_1fr]">
          {/* brand */}
          <div>
            <Link href="/" className="inline-flex items-center gap-2">
              <Image src="/logo.png" alt="Mini Bow" width={40} height={40} className="border-2 border-blush" />
              <span className="font-display text-[11px] text-blush">MINI BOW</span>
            </Link>
            <p className="mt-3 max-w-xs text-sm text-ink-soft">
              Small bows, big smiles — handmade with love in India.
            </p>
            <div className="mt-4">
              <SocialLinks />
            </div>
          </div>

          {/* link columns */}
          {columns.map((col) => (
            <div key={col.title}>
              <h4
                className="mb-3 text-[10px] font-bold uppercase tracking-widest text-blush"
                style={{ fontFamily: "var(--font-display)" }}
              >
                {col.title}
              </h4>
              <ul className="flex flex-col gap-2">
                {col.links.map((link) => (
                  <li key={link.label}>
                    <Link
                      href={link.href}
                      className="text-sm text-ink-soft transition-colors hover:text-blush"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>

      {/* bottom bar */}
      <div className="border-t-2 border-secondary bg-card">
        <div className="mx-auto flex max-w-7xl flex-col items-center gap-3 px-4 py-4 sm:flex-row sm:justify-between sm:px-6 lg:px-8">
          <p className="text-xs text-ink-soft">
            &copy; {new Date().getFullYear()} Mini Bow. All rights reserved.
          </p>
          <div className="flex flex-wrap gap-2">
            {payments.map((p) => (
              <span
                key={p}
                className="border border-secondary bg-cream px-2 py-0.5 text-[9px] font-bold text-ink"
              >
                {p}
              </span>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
