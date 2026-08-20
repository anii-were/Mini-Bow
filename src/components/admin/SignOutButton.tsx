"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";

export default function SignOutButton({ enabled }: { enabled: boolean }) {
  const router = useRouter();
  const [busy, setBusy] = useState(false);

  if (!enabled) return null;

  async function handleSignOut() {
    setBusy(true);
    await fetch("/api/auth/logout", { method: "POST" });
    router.push("/");
    router.refresh();
  }

  return (
    <button
      type="button"
      onClick={handleSignOut}
      disabled={busy}
      className="squish rounded-full border-2 border-blush bg-white/70 px-4 py-2 text-sm font-semibold text-pink-dark transition-colors hover:bg-white disabled:opacity-50"
    >
      {busy ? "…" : "Sign out"}
    </button>
  );
}
