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
      className="pixel-btn bg-card border-secondary text-ink"
    >
      {busy ? "..." : "EXIT"}
    </button>
  );
}
