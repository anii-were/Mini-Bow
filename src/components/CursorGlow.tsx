"use client";

import { useEffect, useRef } from "react";

export default function CursorGlow() {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const coarse = window.matchMedia("(pointer: coarse)");
    if (coarse.matches) return;

    let x = window.innerWidth / 2;
    let y = window.innerHeight / 2;
    let targetX = x;
    let targetY = y;
    let lastTrail = 0;
    let raf = 0;

    const trailGlyphs = ["✦", "✧", "✨", "💗", "🩷"];

    function onMove(e: MouseEvent) {
      targetX = e.clientX;
      targetY = e.clientY;

      const now = performance.now();
      if (now - lastTrail > 90) {
        lastTrail = now;
        const s = document.createElement("span");
        s.className = "cursor-trail";
        s.textContent = trailGlyphs[Math.floor(Math.random() * trailGlyphs.length)];
        s.style.left = `${e.clientX + (Math.random() * 18 - 9)}px`;
        s.style.top = `${e.clientY + (Math.random() * 18 - 9)}px`;
        document.body.appendChild(s);
        window.setTimeout(() => s.remove(), 1600);
      }
    }

    function loop() {
      x += (targetX - x) * 0.16;
      y += (targetY - y) * 0.16;
      ref.current!.style.transform = `translate(${x - 160}px, ${y - 160}px)`;
      raf = requestAnimationFrame(loop);
    }

    function onPointerDown(e: PointerEvent) {
      const sparkles = ["✨", "💖", "⭐", "🩷", "✦"];
      for (let i = 0; i < 6; i++) {
        const s = document.createElement("span");
        s.className = "sparkle-burst";
        s.textContent = sparkles[Math.floor(Math.random() * sparkles.length)];
        const angle = (i / 6) * Math.PI * 2 + Math.random() * 0.8;
        const dist = 34 + Math.random() * 34;
        s.style.left = `${e.clientX}px`;
        s.style.top = `${e.clientY}px`;
        s.style.setProperty("--dx", `${Math.cos(angle) * dist}px`);
        s.style.setProperty("--dy", `${Math.sin(angle) * dist}px`);
        document.body.appendChild(s);
        window.setTimeout(() => s.remove(), 750);
      }
    }

    window.addEventListener("mousemove", onMove, { passive: true });
    window.addEventListener("pointerdown", onPointerDown, { passive: true });
    raf = requestAnimationFrame(loop);

    return () => {
      window.removeEventListener("mousemove", onMove);
      window.removeEventListener("pointerdown", onPointerDown);
      cancelAnimationFrame(raf);
    };
  }, []);

  return <div ref={ref} className="cursor-glow" aria-hidden />;
}
