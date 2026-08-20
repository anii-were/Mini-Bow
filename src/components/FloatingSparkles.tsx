const GLYPHS = ["✦", "✧", "✨", "💖", "🎀"];

function seeded(i: number) {
  const x = Math.sin(i * 127.1 + 311.7) * 43758.5453;
  return x - Math.floor(x);
}

interface FloatingSparklesProps {
  count?: number;
}

export default function FloatingSparkles({ count = 12 }: FloatingSparklesProps) {
  const sparkles = Array.from({ length: count }, (_, i) => ({
    glyph: GLYPHS[i % GLYPHS.length],
    left: seeded(i * 2) * 100,
    duration: 16 + seeded(i * 2 + 1) * 14,
    delay: seeded(i * 2 + 2) * 22,
    size: 10 + seeded(i * 2 + 3) * 10,
  }));

  return (
    <div aria-hidden>
      {sparkles.map((s, i) => (
        <span
          key={i}
          className="ambient-sparkle"
          style={{
            left: `${s.left}%`,
            fontSize: `${s.size}px`,
            animationDuration: `${s.duration}s`,
            animationDelay: `${s.delay}s`,
          }}
        >
          {s.glyph}
        </span>
      ))}
    </div>
  );
}
