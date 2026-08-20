import type { Metadata } from "next";
import Button from "@/components/ui/Button";
import PageHero from "@/components/ui/PageHero";
import Reveal from "@/components/ui/Reveal";
import SectionTitle from "@/components/ui/SectionTitle";
import { formatPrice } from "@/lib/format";
import { PASSPORT_MIN_ORDER, PASSPORT_SIZE, REWARDS } from "@/lib/rewards";

export const metadata: Metadata = {
  title: "Passport rewards",
  description:
    "Earn a Mini Bow Passport stamp with every order and unlock free rewards as you collect.",
};

const steps = [
  {
    emoji: "🛒",
    title: "Place an order",
    text: `Checkout with your WhatsApp number — every order counts, no sign-up needed.`,
  },
  {
    emoji: "🛂",
    title: "Get your passport",
    text: `Orders above ${formatPrice(PASSPORT_MIN_ORDER)} unlock a FREE Mini Bow Passport with your first stamp.`,
  },
  {
    emoji: "⭐",
    title: "Collect stamps",
    text: `Every order adds 1 stamp to your passport, up to ${PASSPORT_SIZE} stamps.`,
  },
  {
    emoji: "🎁",
    title: "Unlock rewards",
    text: "Hit the milestones below and we send your reward with your next order.",
  },
];

export default function RewardsPage() {
  return (
    <div className="bg-grad-blush-soft">
      <PageHero
        emoji="🛂"
        eyebrow="Mini Bow Passport & Stamps"
        title={
          <>
            Collect stamps,{" "}
            <span className="text-shimmer bg-gradient-to-r from-pink-dark via-pink to-gold bg-clip-text text-transparent">
              unlock treats
            </span>{" "}
            🎀
          </>
        }
        subtitle="Every Mini Bow order earns you a stamp on your very own passport. Reach a milestone and we'll send you a surprise, on us."
      />

      <div className="mx-auto max-w-5xl px-4 pb-16 sm:px-6 lg:px-8">

        {/* how it works */}
        <section className="mt-16">
          <Reveal>
            <SectionTitle
              eyebrow="How it works"
              title={
                <>
                  Four tiny steps to <span className="text-gold">free goodies</span>
                </>
              }
            />
          </Reveal>
          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {steps.map((step, i) => (
              <Reveal key={step.title} delay={i * 90} className="flex h-full">
                <div className="relative flex h-full flex-col items-center gap-3 rounded-[28px] border border-blush/40 bg-card p-6 text-center shadow-card transition-all duration-300 hover:-translate-y-1 hover:shadow-pop">
                  <span className="washi-tape absolute -top-3 left-1/2 -translate-x-1/2 rounded-sm px-3 py-0.5 text-[10px] font-extrabold uppercase tracking-widest text-pink-deep">
                    Step {i + 1}
                  </span>
                  <span className="hover-wobble mt-3 text-5xl">{step.emoji}</span>
                  <h3 className="font-display text-lg font-semibold text-pink-deep">{step.title}</h3>
                  <p className="text-sm text-ink-soft">{step.text}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </section>

        {/* milestones */}
        <section className="mt-20">
          <Reveal>
            <SectionTitle
              eyebrow="Reward milestones"
              title={
                <>
                  What your{" "}
                  <span className="text-shimmer bg-gradient-to-r from-gold via-pink-dark to-gold bg-clip-text text-transparent">
                    stamps unlock
                  </span>
                </>
              }
              subtitle={`Fill your passport with ${PASSPORT_SIZE} stamps to reach the grand prize.`}
            />
          </Reveal>
          <div className="mt-10 flex flex-col gap-4">
            {REWARDS.map((reward, i) => (
              <Reveal key={reward.at} delay={i * 80}>
                <div className="flex items-center gap-5 rounded-[28px] border-2 border-blush/40 bg-white p-5 shadow-card transition-all duration-300 hover:-translate-y-0.5 hover:border-gold/50 hover:shadow-pop-lg sm:p-6">
                  <span className="flex h-16 w-16 shrink-0 items-center justify-center rounded-full bg-grad-gold text-3xl shadow-sticker">
                    {reward.emoji}
                  </span>
                  <div className="min-w-0 flex-1">
                    <p className="font-display text-xl font-semibold text-pink-deep">{reward.label}</p>
                    <p className="text-sm font-semibold text-ink-soft">
                      Unlocks at {reward.at} stamp{reward.at > 1 ? "s" : ""}
                    </p>
                  </div>
                  <div className="flex shrink-0 flex-wrap gap-1.5">
                    {Array.from({ length: PASSPORT_SIZE }).map((_, s) => (
                      <span
                        key={s}
                        className={`h-3 w-3 rounded-full transition-all ${
                          s < reward.at ? "bg-grad-gold shadow-sticker" : "bg-blush/60"
                        }`}
                      />
                    ))}
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </section>

        {/* CTA */}
        <Reveal>
          <div className="relative mt-20 overflow-hidden rounded-[40px] border-2 border-dashed border-gold bg-gradient-to-br from-gold-soft/80 via-cream to-blush-soft p-8 text-center shadow-pop-lg sm:p-14">
            <span className="animate-twinkle absolute left-10 top-10 text-2xl text-gold">✦</span>
            <span className="animate-twinkle absolute right-12 top-14 text-xl text-pink-dark" style={{ animationDelay: "1.1s" }}>✧</span>
            <span className="animate-twinkle absolute bottom-10 left-1/4 text-lg text-gold" style={{ animationDelay: "0.6s" }}>✨</span>
            <span className="animate-float inline-block text-6xl">🛂</span>
            <h2 className="mt-4 font-display text-3xl font-semibold text-pink-deep sm:text-4xl">
              Ready to start your{" "}
              <span className="text-shimmer bg-gradient-to-r from-gold via-pink-dark to-gold bg-clip-text text-transparent">
                collection?
              </span>
            </h2>
            <p className="mx-auto mt-3 max-w-md text-ink">
              Add a few cuties to your cart — orders above {formatPrice(PASSPORT_MIN_ORDER)}{" "}
              come with a free passport and your very first stamp.
            </p>
            <div className="mt-7 flex flex-wrap justify-center gap-4">
              <Button href="/shop" size="lg">Start shopping 🎀</Button>
              <Button href="/track-order" variant="white" size="lg">Check your orders 📦</Button>
            </div>
          </div>
        </Reveal>
      </div>
    </div>
  );
}
