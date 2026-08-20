import type { Metadata } from "next";
import Button from "@/components/ui/Button";
import Reveal from "@/components/ui/Reveal";
import SectionTitle from "@/components/ui/SectionTitle";

export const metadata: Metadata = {
  title: "About",
  description: "The Mini Bow story — handmade bows made with a whole lot of love.",
};

const values = [
  {
    emoji: "🤲",
    title: "Handmade, always",
    text: "Every bow is tied by real hands, not machines. Small batches mean every piece gets its moment.",
  },
  {
    emoji: "💗",
    title: "Made with love",
    text: "We pick fabrics, colours and charms that make people smile before they even unbox them.",
  },
  {
    emoji: "🌱",
    title: "Kind to the planet",
    text: "Cute doesn't have to cost the earth. Our packaging is recyclable and we keep waste tiny.",
  },
  {
    emoji: "🎀",
    title: "For every you",
    text: "Bows for school, work, parties and quiet everyday moments — for every personality under the sun.",
  },
];

export default function AboutPage() {
  return (
    <div className="bg-grad-blush-soft">
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <Reveal>
          <SectionTitle
            eyebrow="Our little story"
            title={
              <>
                Small bows,{" "}
                <span className="text-shimmer bg-gradient-to-r from-pink-dark via-pink to-gold bg-clip-text text-transparent">
                  big smiles
                </span>
              </>
            }
            subtitle="Mini Bow started with a simple idea: the right tiny accessory can make an ordinary day feel special."
          />
        </Reveal>

        {/* story card */}
        <Reveal delay={120}>
          <div className="relative mt-12 overflow-hidden rounded-[40px] border-2 border-dashed border-blush bg-grad-card p-8 shadow-pop-lg sm:p-14">
            <span className="animate-twinkle absolute left-8 top-8 text-2xl text-gold">✦</span>
            <span className="animate-twinkle absolute right-10 top-12 text-xl text-pink-dark" style={{ animationDelay: "1.1s" }}>✧</span>
            <div className="grid items-center gap-10 lg:grid-cols-[1.1fr_0.9fr]">
              <div className="flex flex-col gap-5">
                <span className="animate-float inline-flex w-fit text-6xl" style={{ "--tilt": "-4deg" } as React.CSSProperties}>🎀</span>
                <p className="text-lg leading-relaxed text-ink">
                  It began on a tiny table with a spool of ribbon and a question:{" "}
                  <em>why do accessories have to be boring?</em> We started tying bows for friends
                  and family, and soon every bow sold out before we could finish making the next.
                </p>
                <p className="text-lg leading-relaxed text-ink">
                  Today we hand-make bows, clips, mystery cups, stickers and gift sets for{" "}
                  <b className="text-pink-deep">happy customers across India</b> — each one
                  packed with the same love as that very first bow.
                </p>
                <p className="font-display text-xl font-semibold text-pink-deep">
                  Because small things, done with love, are the best things of all. 💗
                </p>
              </div>
              <div className="relative mx-auto w-full max-w-sm">
                <div className="dashed-card absolute left-1/2 top-1/2 h-[94%] w-[94%] -translate-x-1/2 -translate-y-1/2 rounded-[36px] opacity-60" />
                <div className="animate-float-slow relative flex aspect-square items-center justify-center rounded-[32px] border-2 border-gold/60 bg-grad-blush shadow-pop-lg" style={{ "--tilt": "-2deg" } as React.CSSProperties}>
                  <div className="flex flex-col items-center gap-4 text-center">
                    <span className="animate-wiggle text-8xl">🎀</span>
                    <span className="rounded-full bg-white/85 px-5 py-2 font-display text-sm font-semibold text-pink-deep shadow-sticker">
                      Est. 2026 · Handmade in India
                    </span>
                  </div>
                </div>
                <span className="animate-float absolute -right-3 -top-4 rounded-2xl bg-grad-gold px-4 py-2 font-display text-sm font-semibold text-white shadow-sticker" style={{ "--tilt": "4deg" } as React.CSSProperties}>
                  💖 Just launched, already loved
                </span>
              </div>
            </div>
          </div>
        </Reveal>

        {/* values */}
        <section className="mt-24">
          <Reveal>
            <SectionTitle
              eyebrow="What we believe"
              title={
                <>
                  Cute is our{" "}
                  <span className="text-gold">compass</span>
                </>
              }
            />
          </Reveal>
          <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {values.map((v, i) => (
              <Reveal key={v.title} delay={(i % 4) * 90}>
                <div className="group flex h-full flex-col gap-3 rounded-[28px] border border-blush/40 bg-card p-6 shadow-card transition-all duration-300 hover:-translate-y-2 hover:shadow-pop-lg">
                  <span className="flex h-14 w-14 items-center justify-center rounded-2xl bg-grad-blush text-2xl shadow-sticker transition-transform duration-300 group-hover:scale-110 group-hover:-rotate-6">
                    {v.emoji}
                  </span>
                  <h3 className="font-display text-lg font-semibold text-pink-deep">{v.title}</h3>
                  <p className="text-sm leading-relaxed text-ink-soft">{v.text}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </section>

        <Reveal className="mt-20 flex flex-col items-center gap-6 text-center">
          <span className="animate-float text-6xl">🛍️</span>
          <h2 className="max-w-xl font-display text-4xl font-semibold text-pink-deep sm:text-5xl">
            Come say hi — we saved a bow for you
          </h2>
          <Button href="/shop" size="lg">
            Shop the bows 🎀
          </Button>
        </Reveal>
      </div>
    </div>
  );
}
