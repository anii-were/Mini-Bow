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
  const btn = size === "sm" ? "h-8 w-8 text-base" : "h-9 w-9 text-lg";
  const num = size === "sm" ? "w-7 text-base" : "w-8 text-lg";

  return (
    <div className="flex items-center gap-1 rounded-full border-2 border-blush bg-white p-1 shadow-sticker">
      <button
        onClick={() => onChange(Math.max(min, qty - 1))}
        className={`squish flex ${btn} items-center justify-center rounded-full font-bold text-pink-dark hover:bg-blush/30`}
        aria-label="Decrease quantity"
        disabled={qty <= min}
      >
        −
      </button>
      <span className={`${num} text-center font-display font-semibold text-pink-deep`}>
        {qty}
      </span>
      <button
        onClick={() => onChange(Math.min(max, qty + 1))}
        className={`squish flex ${btn} items-center justify-center rounded-full font-bold text-pink-dark hover:bg-blush/30`}
        aria-label="Increase quantity"
        disabled={qty >= max}
      >
        +
      </button>
    </div>
  );
}
