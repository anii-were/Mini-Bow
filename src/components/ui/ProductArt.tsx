interface ProductArtProps {
  emoji: string;
  gradient: string;
  image?: string;
  className?: string;
  size?: "sm" | "md" | "lg";
}

const emojiSizes = {
  sm: "text-5xl",
  md: "text-6xl sm:text-7xl",
  lg: "text-7xl sm:text-8xl",
};

const blobSizes = {
  sm: "w-24 h-24",
  md: "w-32 h-32 sm:w-40 sm:h-40",
  lg: "w-44 h-44 sm:w-56 sm:h-56",
};

export default function ProductArt({
  emoji,
  gradient,
  image,
  className = "",
  size = "md",
}: ProductArtProps) {
  return (
    <div
      className={`relative flex items-center justify-center overflow-hidden ${className}`}
      style={{ background: gradient || "var(--color-cream)" }}
    >
      {image ? (
        <>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={image}
            alt=""
            className="h-full w-full object-cover"
            style={{ imageRendering: "auto" }}
          />
          {/* pixel scanline overlay */}
          <div className="pointer-events-none absolute inset-0 bg-[repeating-linear-gradient(0deg,transparent_0px,transparent_2px,rgba(0,0,0,0.04)_2px,rgba(0,0,0,0.04)_4px)]" />
          {/* pixel corner markers */}
          <div className="absolute left-2 top-2 h-2 w-2 bg-gold" />
          <div className="absolute right-2 top-2 h-2 w-2 bg-gold" />
          <div className="absolute bottom-2 left-2 h-2 w-2 bg-gold" />
          <div className="absolute bottom-2 right-2 h-2 w-2 bg-gold" />
        </>
      ) : (
        <>
          {/* pixel pedestal */}
          <div
            className={`relative flex items-center justify-center border-3 border-blush bg-card/80 ${blobSizes[size]}`}
          >
            <span
              className={`animate-float select-none ${emojiSizes[size]}`}
              style={{ "--tilt": "0deg" } as React.CSSProperties}
            >
              {emoji}
            </span>
          </div>
          {/* pixel corner markers */}
          <div className="absolute left-2 top-2 h-1.5 w-1.5 bg-gold" />
          <div className="absolute right-2 top-2 h-1.5 w-1.5 bg-gold" />
          <div className="absolute bottom-2 left-2 h-1.5 w-1.5 bg-gold" />
          <div className="absolute bottom-2 right-2 h-1.5 w-1.5 bg-gold" />
        </>
      )}
    </div>
  );
}
