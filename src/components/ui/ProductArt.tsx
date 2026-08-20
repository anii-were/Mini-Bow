interface ProductArtProps {
  emoji: string;
  gradient: string;
  image?: string;
  className?: string;
  size?: "sm" | "md" | "lg";
}

const emojiSizes = {
  sm: "text-6xl",
  md: "text-7xl sm:text-8xl",
  lg: "text-8xl sm:text-9xl",
};

const blobSizes = {
  sm: "w-24 h-24",
  md: "w-32 h-32 sm:w-40 sm:h-40",
  lg: "w-44 h-44 sm:w-56 sm:h-56",
};

/**
 * CSS-drawn placeholder art so the store looks finished before
 * real product photos are dropped in. Pass `image` to use a real
 * product photo instead. Swap for <Image> later.
 */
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
      style={{ background: gradient }}
    >
      {image ? (
        <>
          {/* real product photo */}
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={image} alt="" className="h-full w-full object-cover" />
          {/* soft sheen */}
          <div className="pointer-events-none absolute -top-1/4 left-1/4 h-1/2 w-1/2 rounded-full bg-white/40 blur-2xl" />
          {/* cute sparkles */}
          <span className="animate-twinkle absolute left-[12%] top-[14%] text-xl text-white drop-shadow" style={{ animationDelay: "0.4s" }}>
            ✦
          </span>
          <span className="animate-twinkle absolute bottom-[16%] right-[14%] text-sm text-white drop-shadow" style={{ animationDelay: "1.2s" }}>
            ✧
          </span>
          <span className="animate-twinkle absolute right-[10%] top-[22%] text-lg text-white drop-shadow" style={{ animationDelay: "0.8s" }}>
            ✨
          </span>
          {/* bottom ribbon flourish */}
          <div className="absolute inset-x-0 bottom-0 h-3 bg-gradient-to-t from-black/10 to-transparent" />
        </>
      ) : (
        <>
          {/* soft sheen */}
          <div className="pointer-events-none absolute -top-1/4 left-1/4 h-1/2 w-1/2 rounded-full bg-white/50 blur-2xl" />
          {/* blob pedestal */}
          <div
            className={`relative flex items-center justify-center rounded-full bg-white/45 backdrop-blur-sm shadow-sticker ${blobSizes[size]}`}
          >
            <span
              className={`animate-float select-none ${emojiSizes[size]}`}
              style={{ "--tilt": "-3deg" } as React.CSSProperties}
            >
              {emoji}
            </span>
          </div>
          {/* cute sparkles */}
          <span className="animate-twinkle absolute left-[12%] top-[14%] text-xl" style={{ animationDelay: "0.4s" }}>
            ✦
          </span>
          <span className="animate-twinkle absolute bottom-[16%] right-[14%] text-sm" style={{ animationDelay: "1.2s" }}>
            ✧
          </span>
          <span className="animate-twinkle absolute right-[10%] top-[22%] text-lg" style={{ animationDelay: "0.8s" }}>
            ✨
          </span>
          {/* bottom ribbon flourish */}
          <div className="absolute inset-x-0 bottom-0 h-3 bg-gradient-to-t from-black/10 to-transparent" />
        </>
      )}
    </div>
  );
}
