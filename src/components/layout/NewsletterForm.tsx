"use client";

import { useState } from "react";

type State = "idle" | "sending" | "done" | "already" | "error";

const labels: Record<State, string> = {
  idle: "Join the club",
  sending: "Subscribing… 💌",
  done: "Yay, you're in! 🎀",
  already: "Already a bestie 💗",
  error: "Oops, try again 😅",
};

export default function NewsletterForm() {
  const [email, setEmail] = useState("");
  const [state, setState] = useState<State>("idle");

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!email.trim() || state === "sending") return;
    setState("sending");
    try {
      const res = await fetch("/api/newsletter", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email }),
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok) {
        setState("error");
      } else {
        setState(data.message === "already-subscribed" ? "already" : "done");
        setEmail("");
      }
    } catch {
      setState("error");
    }
    window.setTimeout(() => setState("idle"), 3500);
  }

  return (
    <form onSubmit={handleSubmit} className="flex w-full max-w-md flex-col gap-3 sm:flex-row">
      <input
        type="email"
        required
        value={email}
        onChange={(e) => setEmail(e.target.value)}
        placeholder="you@cutemail.com"
        className="h-12 flex-1 rounded-full border-2 border-blush bg-white px-5 text-sm font-semibold text-ink transition-shadow duration-300 placeholder:text-ink-soft hover:shadow-sticker focus:border-pink focus:shadow-pop focus:outline-none"
      />
      <button
        type="submit"
        disabled={state === "sending"}
        className="btn-pop shine-hover h-12 rounded-full bg-grad-button px-7 font-display text-sm font-bold text-white shadow-pop disabled:opacity-70"
      >
        <span key={state} className="animate-pop-in inline-block">
          {labels[state]}
        </span>
      </button>
    </form>
  );
}
