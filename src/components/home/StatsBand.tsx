const stats = [
  { value: "100%", label: "Handmade in India", emoji: "🤲" },
  { value: "50+", label: "Cute designs & counting", emoji: "🎀" },
  { value: "4.9★", label: "Loved by our cuties", emoji: "💗" },
  { value: "7-day", label: "No-fuss easy returns", emoji: "🔄" },
];

export default function StatsBand() {
  return (
    <section className="border-y-2 border-dashed border-blush/40 bg-white/80">
      <div className="mx-auto grid max-w-7xl grid-cols-2 gap-x-4 gap-y-10 px-4 py-12 sm:px-6 lg:grid-cols-4 lg:px-8">
        {stats.map((s, i) => (
          <div key={s.label} className="flex flex-col items-center gap-1 text-center">
            <span className="animate-float inline-flex text-3xl" style={{ "--tilt": "0deg", animationDelay: `${i * 0.4}s` } as React.CSSProperties}>
              {s.emoji}
            </span>
            <span className="stat-number text-5xl sm:text-6xl">{s.value}</span>
            <span className="text-xs font-bold uppercase tracking-widest text-ink-soft sm:text-sm">
              {s.label}
            </span>
          </div>
        ))}
      </div>
    </section>
  );
}
