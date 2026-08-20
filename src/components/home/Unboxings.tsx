import Link from "next/link";
import SectionTitle from "@/components/ui/SectionTitle";
import { UNBOXING_INSTAGRAM, UNBOXING_REELS, UNBOXING_TAG, UNBOXING_WHATSAPP } from "@/lib/unboxings";

export default function Unboxings() {
  return (
    <section className="relative mx-auto max-w-7xl px-4 pt-24 sm:px-6 lg:px-8">
      <span className="animate-float absolute left-2 top-10 hidden text-4xl opacity-40 lg:block" style={{ "--tilt": "-6deg" } as React.CSSProperties}>🎬</span>
      <span className="animate-float-rev absolute right-2 top-16 hidden text-4xl opacity-40 lg:block" style={{ "--tilt": "8deg" } as React.CSSProperties}>📸</span>

      <SectionTitle
        eyebrow="Mini Bow unboxings"
        title={
          <>
            Unbox the <span className="text-shimmer bg-gradient-to-r from-pink-dark via-pink to-gold bg-clip-text text-transparent">Mini Bow</span>{" "}
            Magic ✨
          </>
        }
        subtitle="See what our customers received! Real hauls, real reactions, real cuteness."
      />

      <div className="mt-12 grid grid-cols-2 gap-4 sm:gap-6 lg:grid-cols-3">
        {UNBOXING_REELS.map((reel, i) => (
          <div
            key={reel.id}
            className="group relative aspect-[9/16] overflow-hidden rounded-[28px] border border-blush/40 shadow-card transition-all duration-300 hover:-translate-y-2 hover:rotate-0 hover:shadow-pop-lg"
            style={{ background: reel.gradient }}
          >
            <span
              className="animate-twinkle absolute right-3 top-3 z-10 text-lg text-gold"
              style={{ animationDelay: `${(i % 4) * 0.35}s` }}
            >
              ✦
            </span>

            <span className="absolute left-3 top-3 z-10 rounded-full bg-black/35 px-3 py-1 text-[10px] font-extrabold uppercase tracking-widest text-white backdrop-blur-sm">
              ▶ Reel
            </span>

            {reel.videoUrl ? (
              <video
                src={reel.videoUrl}
                className="h-full w-full object-cover"
                muted
                loop
                playsInline
                preload="metadata"
              />
            ) : (
              <span className="flex h-full w-full items-center justify-center">
                <span
                  className="animate-float text-7xl drop-shadow-sm sm:text-8xl"
                  style={{ animationDelay: `${(i % 4) * 0.35}s`, "--tilt": "0deg" } as React.CSSProperties}
                >
                  {reel.emoji}
                </span>
              </span>
            )}

            <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/70 via-black/30 to-transparent p-4 pt-14 sm:p-5 sm:pt-16">
              <span className="block text-xs font-bold uppercase tracking-widest text-white/80">
                {reel.caption}
              </span>
              <span className="mt-1 block font-display text-sm font-semibold leading-tight text-white sm:text-base">
                {reel.customer}
              </span>
              <Link
                href={`/shop/${reel.productSlug}`}
                className="mt-3 inline-flex items-center gap-1.5 rounded-full bg-white px-4 py-2 text-xs font-bold text-pink-dark shadow-sticker transition-all duration-300 group-hover:scale-105"
              >
                Shop what you see →
              </Link>
            </div>
          </div>
        ))}
      </div>

      <div className="relative mt-12 overflow-hidden rounded-[36px] border-2 border-dashed border-blush/50 bg-gradient-to-br from-blush-soft via-cream to-gold-soft/40 p-8 text-center shadow-card sm:p-12">
        <span className="animate-twinkle absolute left-8 top-8 text-xl text-gold">✦</span>
        <span className="animate-twinkle absolute bottom-8 right-10 text-lg text-pink-dark" style={{ animationDelay: "1s" }}>✧</span>

        <div className="relative flex flex-col items-center gap-4">
          <h3 className="font-display text-2xl font-semibold text-pink-deep sm:text-3xl">
            Want to be featured? 🎀
          </h3>
          <p className="max-w-xl text-ink">
            Tag <b className="text-pink-dark">@mini_bow_love</b> in your unboxing reel and use{" "}
            <b className="text-pink-dark">{UNBOXING_TAG}</b> for a chance to be featured on our
            website!
          </p>

          <div className="mt-2 flex flex-col items-center gap-4 sm:flex-row">
            <a
              href={UNBOXING_INSTAGRAM}
              target="_blank"
              rel="noreferrer"
              className="btn-pop shine-hover inline-flex items-center gap-2 rounded-full bg-grad-button px-7 py-3.5 font-display font-semibold tracking-wide text-white shadow-pop transition-all hover:shadow-pop-lg"
            >
              📸 Send on Instagram
            </a>
            <a
              href={UNBOXING_WHATSAPP}
              target="_blank"
              rel="noreferrer"
              className="btn-pop shine-hover inline-flex items-center gap-2 rounded-full bg-grad-gold px-7 py-3.5 font-display font-semibold tracking-wide text-white shadow-pop transition-all hover:shadow-pop-lg"
            >
              💬 Send on WhatsApp
            </a>
          </div>

          <p className="max-w-md text-xs font-semibold text-ink-soft">
            Tip: send us the original video (not a downloaded Instagram version) so it stays crisp
            and pretty on the site. 💗 By submitting, you agree to let Mini Bow feature your video.
          </p>
        </div>
      </div>
    </section>
  );
}
