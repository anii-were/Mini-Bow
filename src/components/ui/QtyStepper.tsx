"use client";

interface QtyStepperProps {
  qty: number;
  onChange: (qty: number) => void;
  min?: number;
  max?: number;
  size?: "sm" | "md";
}

export default function QtyStepper({
  qty,
  onChange,
  min = 1,
  max = 10,
  size = "md",
}: QtyStepperProps) {
  const btn = size === "sm" ? "h-7 w-7 text-sm" : "h-9 w-9 text-base";
  const num = size === "sm" ? "w-8 text-sm" : "w-10 text-lg";

  return (
    <div className="flex items-center border-3 border-blush bg-card">
      <button
        onClick={() => onChange(Math.max(min, qty - 1))}
        className={`squish flex ${btn} items-center justify-center font-bold text-blush hover:bg-blush/20`}
        aria-label="Decrease quantity"
        disabled={qty <= min}
      >
        −
      </button>
      <span className={`${num} text-center font-display text-ink`}>
        {qty}
      </span>
      <button
        onClick={() => onChange(Math.min(max, qty + 1))}
        className={`squish flex ${btn} items-center justify-center font-bold text-blush hover:bg-blush/20`}
        aria-label="Increase quantity"
        disabled={qty >= max}
      >
        +
      </button>
    </div>
  );
}
