"use client";

import { useState, type FormEvent } from "react";
import { useRouter } from "next/navigation";
import Button from "@/components/ui/Button";

const inputCls =
  "h-12 w-full rounded-full border-2 border-blush bg-white px-5 text-sm font-semibold text-ink transition-shadow duration-300 placeholder:text-ink-soft hover:shadow-sticker focus:border-pink focus:shadow-pop focus:outline-none";

export default function LoginForm() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [notice, setNotice] = useState("");
  const [status, setStatus] = useState<"idle" | "submitting">("idle");

  async function handleSubmit(e: FormEvent) {
    e.preventDefault();
    setNotice("");
    setStatus("submitting");
    try {
      const res = await fetch("/api/auth/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, password }),
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok) throw new Error(data.error ?? "Login failed");
      router.push("/admin");
      router.refresh();
    } catch (err) {
      setNotice(err instanceof Error ? err.message : "Login failed");
      setStatus("idle");
    }
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="flex w-full flex-col gap-5 rounded-[32px] border border-blush/50 bg-grad-card p-7 shadow-pop-lg sm:p-8"
    >
      {notice && (
        <p className="animate-pop-in rounded-2xl border-2 border-pink/40 bg-blush-soft px-4 py-3 text-sm font-semibold text-pink-dark">
          {notice}
        </p>
      )}

      <label>
        <span className="mb-1.5 block font-display text-sm font-semibold text-pink-deep">Email</span>
        <input
          type="email"
          autoComplete="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          className={inputCls}
          placeholder="admin@minibow.in"
        />
      </label>

      <label>
        <span className="mb-1.5 block font-display text-sm font-semibold text-pink-deep">Password</span>
        <input
          type="password"
          autoComplete="current-password"
          required
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          className={inputCls}
          placeholder="••••••••"
        />
      </label>

      <Button type="submit" disabled={status === "submitting"}>
        {status === "submitting" ? "Signing in…" : "Sign in"}
      </Button>

      <p className="text-center text-[11px] font-semibold text-ink-soft">
        Admin access is set up with <code className="rounded bg-blush/40 px-1.5 py-0.5 text-pink-deep">ADMIN_EMAIL</code> &{" "}
        <code className="rounded bg-blush/40 px-1.5 py-0.5 text-pink-deep">ADMIN_PASSWORD</code> in .env.local
      </p>
    </form>
  );
}
