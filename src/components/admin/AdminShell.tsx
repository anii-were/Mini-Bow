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
  { href: "/admin", label: "DASHBOARD", emoji: "▶", exact: true },
  { href: "/admin/orders", label: "ORDERS", emoji: "📦", exact: false },
  { href: "/admin/customers", label: "CUSTOMERS", emoji: "🛂", exact: false },
  { href: "/admin/tickets", label: "TICKETS", emoji: "★", exact: false },
  { href: "/admin/payments", label: "PAYMENTS", emoji: "💳", exact: false },
];

export default function AdminShell({ children, authEnabled }: AdminShellProps) {
  const pathname = usePathname();

  return (
    <div className="min-h-screen bg-bg">
      {/* top bar */}
      <div className="sticky top-0 z-40 border-b-4 border-blush bg-cream">
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-4 py-2.5 sm:px-6 lg:px-8">
          <Link href="/admin" className="flex items-center gap-2.5 shrink-0">
            <span className="flex h-8 w-8 items-center justify-center border-2 border-blush bg-card text-lg">
              ▶
            </span>
            <span className="flex flex-col leading-tight">
              <span className="text-[9px] font-bold text-blush" style={{ fontFamily: "var(--font-display)" }}>
                MINI BOW HQ
              </span>
              <span className="text-[8px] font-bold uppercase tracking-widest text-ink-soft">
                ADMIN STUDIO
              </span>
            </span>
          </Link>

          <nav className="no-scrollbar -mx-2 flex items-center gap-1 overflow-x-auto px-2">
            {navItems.map((item) => {
              const active = item.exact
                ? pathname === item.href
                : pathname.startsWith(item.href);
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={`squish flex shrink-0 items-center gap-1.5 border-2 px-3 py-1.5 text-[9px] font-bold ${
                    active
                      ? "border-blush-soft bg-blush text-bg"
                      : "border-secondary bg-card text-ink hover:border-blush"
                  }`}
                  style={{ fontFamily: "var(--font-display)" }}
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
              className="pixel-btn hidden bg-gold border-[#ffee55] text-bg sm:inline-flex"
            >
              + NEW
            </Link>
            <SignOutButton enabled={authEnabled} />
          </div>
        </div>
      </div>

      <main>{children}</main>
    </div>
  );
}
