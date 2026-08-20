import Button from "@/components/ui/Button";

export default function NotFound() {
  return (
    <div className="bg-grad-blush-soft">
      <div className="mx-auto flex min-h-[60vh] max-w-2xl flex-col items-center justify-center gap-6 px-4 text-center sm:px-6">
        <span className="animate-pop-in relative">
          <span className="animate-wiggle inline-block text-7xl">🫧</span>
          <span className="animate-twinkle absolute -right-4 top-0 text-xl text-gold">✨</span>
        </span>
        <h1 className="animate-pop-in font-display text-6xl font-semibold text-pink-deep" style={{ animationDelay: "80ms" }}>
          4
          <span className="text-shimmer bg-gradient-to-r from-pink-dark via-pink to-gold bg-clip-text text-transparent">0</span>
          4
        </h1>
        <p className="animate-pop-in max-w-sm text-ink-soft" style={{ animationDelay: "160ms" }}>
          Oopsie! This page took its bow and left the stage.
        </p>
        <span className="animate-pop-in" style={{ animationDelay: "240ms" }}>
          <Button href="/" size="lg">
            Back to the bows 🎀
          </Button>
        </span>
      </div>
    </div>
  );
}
