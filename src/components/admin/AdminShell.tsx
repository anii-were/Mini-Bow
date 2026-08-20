"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import type { ReactNode } from "react";
import SignOutButton from "./SignOutButton";

interface AdminShellProps {
  children: ReactNode;
  authEnabled: boolean;
}

const navItems = [
  { href: "/admin", label: "Dashboard", emoji: "🎀", exact: true },
  { href: "/admin/orders", label: "Orders", emoji: "📦", exact: false },
  { href: "/admin/customers", label: "Customers", emoji: "🛂", exact: false },
  { href: "/admin/tickets", label: "Golden tickets", emoji: "⭐", exact: false },
  { href: "/admin/payments", label: "Payments", emoji: "💳", exact: false },
];

export default function AdminShell({ children, authEnabled }: AdminShellProps) {
  const pathname = usePathname();

  return (
    <div className="min-h-screen bg-grad-blush-soft">
      {/* top bar */}
      <div className="sticky top-0 z-40 border-b-2 border-dashed border-blush/50 bg-white/90 backdrop-blur-md">
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-4 py-3 sm:px-6 lg:px-8">
          <Link href="/admin" className="flex items-center gap-2.5">
            <span className="animate-wiggle inline-flex h-10 w-10 items-center justify-center rounded-2xl bg-grad-blush text-xl shadow-sticker">
              🎀
            </span>
            <span className="flex flex-col leading-tight">
              <span className="font-display text-base font-semibold text-pink-deep">Mini Bow HQ</span>
              <span className="text-[10px] font-bold uppercase tracking-widest text-ink-soft">
                Admin studio
              </span>
            </span>
          </Link>

          <nav className="no-scrollbar -mx-2 flex items-center gap-1.5 overflow-x-auto px-2">
            {navItems.map((item) => {
              const active = item.exact
                ? pathname === item.href
                : pathname.startsWith(item.href);
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={`shine-hover squish flex shrink-0 items-center gap-1.5 rounded-full px-4 py-2 font-display text-sm font-semibold transition-colors ${
                    active
                      ? "bg-grad-button text-white shadow-pop"
                      : "border border-blush bg-white text-pink-dark hover:bg-blush/30"
                  }`}
                >
                  <span>{item.emoji}</span>
                  <span className="hidden sm:inline">{item.label}</span>
                </Link>
              );
            })}
          </nav>

          <div className="flex shrink-0 items-center gap-2">
            <Link
              href="/admin/new"
              className="btn-pop shine-hover hidden items-center gap-1.5 rounded-full bg-grad-gold px-4 py-2 font-display text-sm font-semibold text-white shadow-pop sm:inline-flex"
            >
              + New
            </Link>
            <SignOutButton enabled={authEnabled} />
          </div>
        </div>
      </div>

      <main>{children}</main>
    </div>
  );
}
