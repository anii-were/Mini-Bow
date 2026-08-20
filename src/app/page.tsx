import Link from "next/link";
import AddToCartButton from "@/components/ui/AddToCartButton";
import Button from "@/components/ui/Button";
import ProductCard from "@/components/ui/ProductCard";
import Reveal from "@/components/ui/Reveal";
import SectionTitle from "@/components/ui/SectionTitle";
import CategoryCircle from "@/components/home/CategoryCircle";
import StatsBand from "@/components/home/StatsBand";
import Unboxings from "@/components/home/Unboxings";
import { categories } from "@/lib/categories";
import { getFeaturedProducts, getProducts } from "@/lib/data";
import { formatPrice } from "@/lib/format";
import { REWARDS } from "@/lib/rewards";

export const dynamic = "force-dynamic";

const testimonials = [
  {
    quote:
      "The Strawberry Crush Bow is even cuter in person. I get compliments every single day!",
    name: "Priya S.",
    role: "Bought the classic trio",
    emoji: "🧁",
  },
  {
    quote:
      "Ordered the Surprise Box for my niece and she literally screamed. Packaging is adorable.",
    name: "Ananya K.",
    role: "Gift set lover",
    emoji: "🎀",
  },
  {
    quote:
      "Quality is unreal for the price. Soft, sturdy and so so pretty. Mini Bow is my whole personality now.",
    name: "Riya M.",
    role: "Repeated customer",
    emoji: "🍓",
  },
];

const marqueeWords = [
  "Cute bows",
  "Hair clips",
  "Gift sets",
  "Party packs",
  "Free shipping",
  "New drops",
];

const collections = [
  {
    emoji: "🎁",
    name: "Mystery Cup Collection",
    gradient: "linear-gradient(135deg, #dff2e7 0%, #d9e9ff 50%, #e8ddd4 100%)",
    href: "/shop?cat=Mystery&tag=cup",
  },
  {
    emoji: "🌈",
    name: "Colour Scoop Collection",
    gradient: "linear-gradient(135deg, #f3e3c0 0%, #ffd9c9 50%, #f8c8dc 100%)",
    href: "/shop?cat=Mystery&tag=colour",
  },
  {
    emoji: "♈",
    name: "Zodiac Mystery Cup Collection",
    gradient: "linear-gradient(135deg, #e6f2ff 0%, #ddc6ee 55%, #f3e3c0 100%)",
    href: "/shop?cat=Mystery&tag=zodiac-cup",
  },
  {
    emoji: "📖",
    name: "Journal Starter Kit Collection",
    gradient: "linear-gradient(135deg, #ffe9d6 0%, #f3e3c0 45%, #d9efe2 100%)",
    href: "/shop?cat=Mystery&tag=journal",
  },
  {
    emoji: "💌",
    name: "Lucky Envelope Collection",
    gradient: "linear-gradient(135deg, #f8c8dc 0%, #fde7f1 55%, #ffe4ee 100%)",
    href: "/shop?cat=Mystery&tag=envelope",
  },
  {
    emoji: "🛍️",
    name: "Korean Accessories",
    gradient: "linear-gradient(135deg, #e8ddd4 0%, #ffe4ee 100%)",
    href: "/shop",
    soon: true,
  },
  {
    emoji: "💎",
    name: "Artificial Jewellery",
    gradient: "linear-gradient(135deg, #ddc6ee 0%, #e6f2ff 100%)",
    href: "/shop",
    soon: true,
  },
  {
    emoji: "📱",
    name: "Phone Covers",
    gradient: "linear-gradient(135deg, #d9e9ff 0%, #dff2e7 100%)",
    href: "/shop",
    soon: true,
  },
  {
    emoji: "🔑",
    name: "Cute Keychains",
    gradient: "linear-gradient(135deg, #ffd9c9 0%, #f3e3c0 100%)",
    href: "/shop",
    soon: true,
  },
  {
    emoji: "✨",
    name: "Stickers & Sticker Packs",
    gradient: "linear-gradient(135deg, #ffe4ee 0%, #f8c8dc 50%, #ffd9c9 100%)",
    href: "/shop?cat=Stickers",
  },
  {
    emoji: "🎀",
    name: "Hair Accessories",
    gradient: "linear-gradient(135deg, #ffe4ee 0%, #f8c8dc 100%)",
    href: "/shop?cat=Classic+Bows",
  },
];

export default async function Home() {
  const featured = await getFeaturedProducts();
  const products = await getProducts();
  const newArrivals = products.filter((p) => p.badge === "New").slice(0, 8);
  const bestsellers =
    products.filter((p) => p.badge === "Bestseller").slice(0, 8).length >= 4
      ? products.filter((p) => p.badge === "Bestseller").slice(0, 8)
      : featured.slice(0, 8);
  const scoopProducts = products.filter((p) => p.tags.includes("scoop"));

  return (
    <>
      {/* ───────────── HERO ───────────── */}
      <section className="bg-grad-blush relative overflow-hidden">
        {/* decorative blobs */}
        <div className="animate-blob absolute -left-24 top-10 h-72 w-72 bg-white/40 blur-2xl" />
        <div className="animate-blob absolute -right-20 bottom-0 h-80 w-80 bg-gold-soft/50 blur-3xl" style={{ animationDelay: "3s" }} />
        <span className="animate-twinkle absolute left-[8%] top-[18%] text-2xl text-pink-dark/60">✦</span>
        <span className="animate-twinkle absolute right-[12%] top-[12%] text-xl text-gold" style={{ animationDelay: "1s" }}>✧</span>

        <div className="mx-auto grid max-w-7xl items-center gap-14 px-4 py-16 sm:px-6 lg:grid-cols-2 lg:px-8 lg:py-20">
          {/* copy */}
          <Reveal className="flex flex-col items-start gap-6">
            <span className="animate-pop-in flex items-center gap-2 rounded-full border border-pink/30 bg-white/70 px-4 py-1.5 text-xs font-bold uppercase tracking-widest text-pink-dark shadow-sticker backdrop-blur-sm">
              🎀 New: Sweet Pea Surprise Box
            </span>
            <h1 className="display-editorial animate-pop-in text-[16vw] leading-[0.9] text-pink-deep sm:text-8xl lg:text-[6.5rem]">
              <span className="word-reveal"><span style={{ animationDelay: "80ms" }}>Bows</span></span>{" "}
              <span className="word-reveal"><span style={{ animationDelay: "200ms" }}>for</span></span>{" "}
              <span className="word-reveal"><span className="text-outline">every</span></span>{" "}
              <span className="word-reveal"><span className="text-shimmer bg-gradient-to-r from-pink-dark via-pink to-gold bg-clip-text text-transparent" style={{ animationDelay: "320ms" }}>mood</span></span>
            </h1>
            <p
              className="animate-pop-in max-w-md text-lg leading-relaxed text-ink"
              style={{ animationDelay: "140ms" }}
            >
              Handmade bows, clips &amp; gift sets that make every day a little sweeter. Cutest
              accessories for the cutest people. 💗
            </p>
            <div className="animate-pop-in flex flex-wrap items-center gap-4" style={{ animationDelay: "210ms" }}>
              <Button href="/shop" size="lg">
                Shop the bows 🛍️
              </Button>
              <Button href="/shop?cat=Gift+Sets" variant="white" size="lg">
                Surprise me 🎁
              </Button>
            </div>
            <div
              className="animate-pop-in mt-2 flex items-center gap-6 text-sm font-bold text-ink"
              style={{ animationDelay: "280ms" }}
            >
              <span className="flex items-center gap-1.5">
                <span className="animate-heartbeat inline-block">💗</span> Just launched, already loved
              </span>
              <span className="flex items-center gap-1.5">
                <span className="text-gold">★★★★★</span> 4.9 rating
              </span>
              <span className="flex items-center gap-1.5">
                <span className="animate-twinkle inline-block">✨</span> 50+ designs
              </span>
            </div>
          </Reveal>

          {/* floating art */}
          <Reveal delay={150} className="relative mx-auto h-[400px] w-full max-w-md sm:h-[470px]">
            {/* dashed ring */}
            <div className="dashed-card absolute left-1/2 top-1/2 h-[300px] w-[300px] -translate-x-1/2 -translate-y-1/2 rounded-full opacity-60 sm:h-[360px] sm:w-[360px]" />

            {/* main bow blob */}
            <div className="blob-animated absolute left-1/2 top-1/2 flex h-[240px] w-[240px] -translate-x-1/2 -translate-y-1/2 items-center justify-center shadow-pop-lg sm:h-[300px] sm:w-[300px]">
              <span className="animate-float text-8xl sm:text-9xl" style={{ "--tilt": "-4deg" } as React.CSSProperties}>
                🎀
              </span>
              {/* rotating handmade badge */}
              <div className="circular-badge -right-5 -top-5">
                <svg viewBox="0 0 100 100">
                  <defs>
                    <path id="badge-circle" d="M 50,50 m -38,0 a 38,38 0 1,1 76,0 a 38,38 0 1,1 -76,0" />
                  </defs>
                  <circle cx="50" cy="50" r="42" fill="#fff" opacity="0.92" />
                  <circle cx="50" cy="50" r="42" fill="none" stroke="var(--color-blush)" strokeWidth="1.5" strokeDasharray="4 4" />
                  <text>
                    <textPath href="#badge-circle">handmade with love • since 2026 •</textPath>
                  </text>
                  <text x="50" y="58" textAnchor="middle" className="badge-center">🎀</text>
                </svg>
              </div>
            </div>

            {/* floating stickers */}
            <div className="animate-float-slow absolute -right-2 top-4 -rotate-6 rounded-2xl bg-grad-gold px-4 py-2 font-display text-sm font-semibold text-white shadow-sticker">
              ✨ New drop
            </div>
            <div className="animate-float-rev absolute -left-2 bottom-10 rotate-3 rounded-2xl bg-white px-4 py-2.5 text-sm font-bold text-pink-dark shadow-sticker">
              💖 Handmade with love
            </div>
            <div className="animate-float absolute -right-1 bottom-24 flex -rotate-3 items-center gap-1.5 rounded-2xl bg-white px-3.5 py-2 text-xs font-bold text-gold shadow-sticker">
              ★ 4.9 Loved by our first cuties
            </div>
            <span className="animate-twinkle absolute left-6 top-6 text-xl text-gold">✦</span>
            <span className="animate-twinkle absolute bottom-2 right-16 text-lg text-pink-dark" style={{ animationDelay: "1.4s" }}>✧</span>
          </Reveal>
        </div>

        {/* wave divider */}
        <svg className="block w-full text-bg" viewBox="0 0 1440 56" fill="currentColor" aria-hidden>
          <path d="M0 56h1440V28c-120 20-240 20-360 0s-240-20-360 0-240 20-360 0-240-20-360 0z" opacity="0.4" />
          <path d="M0 56h1440V40c-120 16-240 16-360 0s-240-16-360 0-240 16-360 0-240-16-360 0z" />
        </svg>
      </section>

      {/* ───────────── MARQUEE ───────────── */}
      <div className="bg-grad-blush-soft relative z-10 -my-3 rotate-[-1.2deg] border-y border-blush/50 py-3 shadow-card">
        <div className="marquee-3 pause-on-hover marquee-band items-center pr-10">
          {[...marqueeWords, ...marqueeWords, ...marqueeWords].map((word, i) => (
            <span key={i} className="flex items-center gap-10 text-2xl">
              <span className="marquee-word">{word}</span>
              <span className="text-gold">✦</span>
            </span>
          ))}
        </div>
      </div>
      <div className="relative z-0 -my-3 rotate-[0.8deg] border-y border-blush/50 bg-white/95 py-3 shadow-card">
        <div className="marquee-3-rev pause-on-hover marquee-band items-center pr-10">
          {[...marqueeWords, ...marqueeWords, ...marqueeWords].map((word, i) => (
            <span key={i} className="flex items-center gap-10 text-2xl">
              <span className="marquee-word outline">{word}</span>
              <span className="text-blush">✿</span>
            </span>
          ))}
        </div>
      </div>

      {/* ───────────── STATS (Miniso-style) ───────────── */}
      <StatsBand />

      {/* ───────────── TOP CATEGORIES (Miniso-style) ───────────── */}
      <section className="mx-auto max-w-7xl px-4 pt-24 sm:px-6 lg:px-8">
        <Reveal>
          <SectionTitle
            eyebrow="Top categories"
            title={
              <>
                Pick your <span className="text-gold">kind of cute</span>
              </>
            }
            subtitle="Six worlds of handmade cuties — tap a circle to dive in."
          />
        </Reveal>
        <div className="mt-14 grid grid-cols-2 gap-x-4 gap-y-10 sm:grid-cols-3 lg:grid-cols-6">
          {categories.map((cat, i) => (
            <Reveal key={cat.name} delay={(i % 6) * 70} className="flex justify-center">
              <CategoryCircle cat={cat} index={i} />
            </Reveal>
          ))}
        </div>
      </section>

      {/* ───────────── NEW ARRIVALS ───────────── */}
      <section className="mx-auto max-w-7xl px-4 pt-24 sm:px-6 lg:px-8">
        <Reveal>
          <div className="flex flex-col items-center gap-4 text-center sm:flex-row sm:justify-between sm:text-left">
            <SectionTitle
              align="left"
              eyebrow="Just dropped"
              title={
                <>
                  New <span className="text-gold">arrivals</span>
                </>
              }
              subtitle="Fresh from the bow bench — be the first to rock them."
            />
            <Button href="/shop" variant="ghost">
              View all →
            </Button>
          </div>
        </Reveal>
        <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {newArrivals.slice(0, 4).map((product, i) => (
            <ProductCard key={product.id} product={product} index={i} />
          ))}
        </div>
      </section>

      {/* ───────────── BESTSELLERS (Top Sellers) ───────────── */}
      <section className="band-soft mt-24 border-y-2 border-dashed border-blush/40 py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Reveal>
            <div className="flex flex-col items-center gap-4 text-center sm:flex-row sm:justify-between sm:text-left">
              <SectionTitle
                align="left"
                eyebrow="Top sellers"
                title={
                  <>
                    Everyone&apos;s <span className="text-gold">favourites</span>
                  </>
                }
                subtitle="The bows flying off the shelves — grab yours before they're gone."
              />
              <Button href="/shop" variant="ghost">
                Shop all →
              </Button>
            </div>
          </Reveal>
          <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {bestsellers.slice(0, 4).map((product, i) => (
              <ProductCard key={product.id} product={product} index={i} />
            ))}
          </div>
        </div>
      </section>

      {/* ───────────── OUR COLLECTIONS ───────────── */}
      <section className="mx-auto max-w-7xl px-4 pt-24 sm:px-6 lg:px-8">
        <Reveal>
          <SectionTitle
            eyebrow="Our collections"
            title={
              <>
                Pick your{" "}
                <span className="text-shimmer bg-gradient-to-r from-pink-dark via-pink to-gold bg-clip-text text-transparent">
                  collection
                </span>
              </>
            }
            subtitle="Cups, scoops, envelopes, journal kits, stickers & more — every little world we make."
          />
        </Reveal>
        <div className="mt-12 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-6">
          {collections.map((col, i) =>
            col.soon ? (
              <div
                key={col.name}
                className="group flex h-full flex-col items-center justify-center gap-2.5 rounded-[26px] border border-dashed border-blush/60 bg-white/60 p-5 text-center shadow-card"
              >
                <span className="text-4xl opacity-70 grayscale-[0.2]">{col.emoji}</span>
                <h3 className="font-display text-sm font-semibold leading-tight text-pink-deep/70">
                  {col.name}
                </h3>
                <span className="rounded-full bg-gold-soft px-3 py-1 text-[10px] font-extrabold uppercase tracking-wide text-pink-deep">
                  Coming soon
                </span>
              </div>
            ) : (
              <Reveal key={col.name} delay={(i % 6) * 70} className="flex h-full">
                <Link
                  href={col.href}
                  className="group flex w-full flex-col overflow-hidden rounded-[26px] border border-blush/40 bg-card shadow-card transition-all duration-300 hover:-translate-y-2 hover:shadow-pop-lg"
                  style={{ background: col.gradient }}
                >
                  <div className="relative flex aspect-square items-center justify-center p-4">
                    <span className="hover-wobble">
                      <span
                        className="animate-bounce-soft inline-block text-6xl drop-shadow-sm sm:text-7xl"
                        style={{ animationDelay: `${(i % 6) * 0.3}s` }}
                      >
                        {col.emoji}
                      </span>
                    </span>
                    <span className="animate-twinkle absolute right-3 top-3 text-lg text-gold" style={{ animationDelay: `${(i % 6) * 0.4}s` }}>✦</span>
                  </div>
                  <div className="flex flex-col items-center gap-2 border-t border-white/60 bg-white/40 p-4 text-center backdrop-blur-sm">
                    <h3 className="font-display text-sm font-semibold leading-tight text-pink-deep">
                      {col.name}
                    </h3>
                    <span className="flex items-center gap-1.5 rounded-full bg-grad-gold px-4 py-1.5 font-display text-xs font-semibold text-white shadow-sticker transition-all duration-300 group-hover:scale-105 group-hover:shadow-pop">
                      Start now →
                    </span>
                  </div>
                </Link>
              </Reveal>
            )
          )}
        </div>
      </section>

      {/* ───────────── MYSTERY SCOOPS ───────────── */}
      <section className="relative mt-24 overflow-hidden border-y-2 border-dashed border-blush/40 bg-gradient-to-br from-mint/25 via-cream to-peach/30 py-24">
        <span className="animate-float absolute left-[5%] top-10 text-5xl opacity-30" style={{ "--tilt": "-6deg" } as React.CSSProperties}>🎲</span>
        <span className="animate-float-rev absolute right-[6%] top-14 text-4xl opacity-30" style={{ "--tilt": "8deg" } as React.CSSProperties}>🔮</span>
        <span className="animate-twinkle absolute left-[14%] bottom-10 text-2xl text-gold">✦</span>
        <span className="animate-twinkle absolute right-[16%] bottom-16 text-xl text-pink-dark" style={{ animationDelay: "1.2s" }}>✧</span>

        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Reveal>
            <SectionTitle
              eyebrow="Mystery scoops"
              title={
                <>
                  Scoop up a{" "}
                  <span className="text-shimmer bg-gradient-to-r from-pink-dark via-pink to-gold bg-clip-text text-transparent">
                    surprise
                  </span>
                </>
              }
              subtitle="One fair price for every mystery — pick your favourite and we'll keep the cute inside a secret."
            />
          </Reveal>

          <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6">
            {scoopProducts.slice(0, 6).map((product, i) => (
              <Reveal key={product.id} delay={(i % 6) * 70} className="flex h-full">
                <Link
                  href={`/shop/${product.slug}`}
                  className="group flex w-full flex-col overflow-hidden rounded-[28px] border border-blush/40 bg-card shadow-card transition-all duration-300 hover:-translate-y-2 hover:shadow-pop-lg"
                >
                  <div className="relative h-40 overflow-hidden" style={{ background: product.gradient }}>
                    {product.image ? (
                      /* eslint-disable-next-line @next/next/no-img-element */
                      <img
                        src={product.image}
                        alt={product.name}
                        className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-110"
                      />
                    ) : (
                      <div className="flex h-full items-center justify-center">
                        <span className="animate-float text-6xl" style={{ "--tilt": "-4deg" } as React.CSSProperties}>
                          {product.emoji}
                        </span>
                      </div>
                    )}
                    <span className="animate-twinkle absolute right-3 top-3 flex h-8 w-8 items-center justify-center rounded-full bg-white/85 font-display text-sm font-bold text-pink-dark shadow-sticker">
                      ?
                    </span>
                  </div>
                  <div className="flex flex-1 flex-col items-center gap-1 p-4 text-center">
                    <h3 className="font-display text-base font-semibold leading-tight text-pink-deep transition-colors group-hover:text-pink-dark">
                      {product.name}
                    </h3>
                    <p className="text-xs text-ink-soft">{product.tagline}</p>
                    <div className="mt-auto pt-2 font-display text-2xl font-bold text-pink-dark">
                      {formatPrice(product.price)}
                    </div>
                    <AddToCartButton product={product} />
                  </div>
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ───────────── GOLDEN TICKET ───────────── */}
      <section className="mx-auto max-w-7xl px-4 pt-24 sm:px-6 lg:px-8">
        <Reveal>
          <div className="relative overflow-hidden rounded-[40px] border-2 border-dashed border-gold bg-gradient-to-br from-gold-soft/80 via-cream to-blush-soft p-8 shadow-pop-lg sm:p-14">
            <span className="animate-twinkle absolute left-8 top-8 text-2xl text-gold">✦</span>
            <span className="animate-twinkle absolute right-10 top-12 text-xl text-pink-dark" style={{ animationDelay: "1.1s" }}>✧</span>
            <span className="animate-twinkle absolute bottom-10 left-1/4 text-lg text-gold" style={{ animationDelay: "0.6s" }}>✨</span>

            <div className="relative grid items-center gap-10 lg:grid-cols-[1.1fr_0.9fr]">
              {/* copy */}
              <div className="flex flex-col items-center gap-5 text-center lg:items-start lg:text-left">
                <span className="animate-pop-in flex items-center gap-2 rounded-full border border-gold bg-white/80 px-4 py-1.5 text-xs font-bold uppercase tracking-widest text-gold shadow-sticker">
                  ⭐ Golden Ticket ⭐
                </span>
                <h2 className="font-display text-3xl font-semibold leading-tight text-pink-deep sm:text-5xl">
                  Find a Golden Ticket{" "}
                  <span className="text-shimmer bg-gradient-to-r from-gold via-pink-dark to-gold bg-clip-text text-transparent">
                    &amp; Win!
                  </span>
                </h2>
                <p className="max-w-md text-lg text-ink">
                  Every Golden Ticket comes with <strong>ONE surprise prize!</strong> 💖
                </p>
                <div className="grid w-full max-w-md grid-cols-1 gap-2.5 sm:grid-cols-2">
                  {[
                    { emoji: "🥄", label: "Free Scoop" },
                    { emoji: "💰", label: "₹100 Shopping Coupon" },
                    { emoji: "💎", label: "Premium Earrings" },
                    { emoji: "🧸", label: "Plush Gift" },
                    { emoji: "✨", label: "Exclusive Sticker Pack" },
                    { emoji: "🎲", label: "Every ticket is a surprise" },
                  ].map((r) => (
                    <div
                      key={r.label}
                      className="flex items-center gap-2.5 rounded-2xl border border-blush/50 bg-white/85 px-3.5 py-2.5 text-sm font-bold text-pink-deep shadow-sticker"
                    >
                      <span className="text-lg">{r.emoji}</span>
                      <span>{r.label}</span>
                    </div>
                  ))}
                </div>
                <p className="text-sm font-semibold text-ink-soft">
                  Find a Golden Ticket hiding in your order — the win is on us! 🎉
                </p>
              </div>

              {/* ticket art */}
              <div className="relative mx-auto w-full max-w-sm">
                <div className="dashed-card absolute left-1/2 top-1/2 h-[92%] w-[92%] -translate-x-1/2 -translate-y-1/2 rounded-[36px] opacity-60" />
                <div className="animate-float-slow relative overflow-hidden rounded-[32px] border-2 border-gold/60 shadow-pop-lg" style={{ "--tilt": "-2deg" } as React.CSSProperties}>
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src="/golden-ticket/front.png"
                    alt="Mini Bow Golden Ticket"
                    className="h-full w-full object-cover"
                  />
                </div>
                <span className="animate-float absolute -right-3 -top-4 rounded-2xl bg-grad-gold px-4 py-2 font-display text-sm font-semibold text-white shadow-sticker" style={{ "--tilt": "4deg" } as React.CSSProperties}>
                  🎉 You win!
                </span>
              </div>
            </div>
          </div>
        </Reveal>
      </section>

      {/* ───────────── PASSPORT & STAMP ───────────── */}
      <section className="relative mt-24 overflow-hidden border-y-2 border-dashed border-blush/40 bg-grad-blush-soft py-24">
        <span className="animate-float absolute left-6 top-8 text-4xl opacity-70" style={{ "--tilt": "-8deg" } as React.CSSProperties}>🛂</span>
        <span className="animate-float-slow absolute bottom-8 right-8 text-4xl opacity-70" style={{ "--tilt": "6deg" } as React.CSSProperties}>✨</span>
        <Reveal>
          <div className="mx-auto grid max-w-7xl items-center gap-12 px-4 sm:px-6 lg:grid-cols-2 lg:px-8">
            {/* left text */}
            <div className="flex flex-col items-start gap-6">
              <span className="flex items-center gap-2 rounded-full border border-gold bg-gold-soft/40 px-4 py-1.5 text-xs font-bold uppercase tracking-widest text-pink-dark">
                🛂 Collect & win
              </span>
              <h2 className="font-display text-3xl font-semibold leading-tight text-pink-deep sm:text-5xl">
                Meet your{" "}
                <span className="text-shimmer bg-gradient-to-r from-gold via-pink-dark to-gold bg-clip-text text-transparent">
                  Mini Bow Passport
                </span>
              </h2>
              <p className="max-w-md text-lg text-ink">
                Every order over <b>₹199</b> comes with a{" "}
                <span className="rounded-full bg-gold-soft/60 px-2 py-0.5 font-bold text-pink-deep">
                  FREE Mini Bow Passport
                </span>{" "}
                + a stamp — fill it and unlock rewards. 💝
              </p>
              <div className="grid w-full max-w-md grid-cols-1 gap-2.5 sm:grid-cols-2">
                {REWARDS.map((s) => (
                  <div
                    key={s.at}
                    className="flex items-center gap-2.5 rounded-2xl border border-blush/50 bg-white/85 px-3.5 py-2.5 text-sm font-bold text-pink-deep shadow-sticker"
                  >
                    <span className="text-lg">{s.emoji}</span>
                    <span>
                      {s.at} ⭐ <span className="text-ink">{s.label}</span>
                    </span>
                  </div>
                ))}
              </div>
              <p className="text-sm font-semibold text-ink-soft">
                Every purchase = 1 stamp. Your first free passport is waiting! 🎀
              </p>
              <Button href="/shop" size="lg">
                Start collecting 🎀
              </Button>
            </div>

            {/* right art */}
            <div className="relative mx-auto w-full max-w-sm">
              <div className="dashed-card absolute left-1/2 top-1/2 h-[92%] w-[92%] -translate-x-1/2 -translate-y-1/2 rounded-[36px] opacity-60" />
              <div className="animate-float-slow relative overflow-hidden rounded-[32px] border-2 border-gold/60 shadow-pop-lg" style={{ "--tilt": "-2deg" } as React.CSSProperties}>
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src="/passport/passport.png"
                  alt="Mini Bow Passport card"
                  className="h-full w-full object-cover"
                />
              </div>
              <div className="animate-float absolute -bottom-5 -left-6 h-28 w-28 overflow-hidden rounded-full border-2 border-gold/60 bg-white shadow-pop-lg" style={{ "--tilt": "6deg" } as React.CSSProperties}>
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src="/passport/stamp.png"
                  alt="Mini Bow rubber stamp"
                  className="h-full w-full object-cover"
                />
              </div>
              <span className="animate-float absolute -right-3 -top-4 rounded-2xl bg-grad-gold px-4 py-2 font-display text-sm font-semibold text-white shadow-sticker" style={{ "--tilt": "4deg" } as React.CSSProperties}>
                ✨ Stamp it!
              </span>
            </div>
          </div>
        </Reveal>
      </section>

      {/* ───────────── PROMO BANNER ───────────── */}
      <section className="mx-auto max-w-7xl px-4 pt-24 sm:px-6 lg:px-8">
        <Reveal>
          <div className="bg-animated-deep relative overflow-hidden rounded-[40px] p-10 text-white shadow-pop-lg sm:p-16">
            <span className="animate-float absolute left-6 top-6 text-5xl opacity-90" style={{ "--tilt": "-8deg" } as React.CSSProperties}>🧸</span>
            <span className="animate-float-slow absolute right-8 top-10 text-6xl opacity-80" style={{ "--tilt": "6deg" } as React.CSSProperties}>🎀</span>
            <span className="animate-float-rev absolute bottom-6 left-1/3 text-4xl opacity-70" style={{ "--tilt": "5deg" } as React.CSSProperties}>✨</span>
            <div className="relative flex flex-col items-center gap-6 text-center">
              <span className="rounded-full bg-white/20 px-4 py-1.5 text-xs font-bold uppercase tracking-widest backdrop-blur-sm">
                Limited time
              </span>
              <h2 className="max-w-2xl font-display text-3xl font-semibold leading-tight sm:text-5xl">
                Back-to-school bows, <span className="text-gold-soft">up to 30% off</span>
              </h2>
              <p className="max-w-md text-white/85">
                Stock up on everyday cuties before the season sells out.
              </p>
              <Button href="/shop" variant="white" size="lg">
                Grab the deal 🎒
              </Button>
            </div>
          </div>
        </Reveal>
      </section>

      {/* ───────────── UNBOXINGS ───────────── */}
      <Unboxings />

      {/* ───────────── TESTIMONIALS ───────────── */}
      <section className="mx-auto max-w-7xl px-4 pt-24 sm:px-6 lg:px-8">
        <Reveal>
          <SectionTitle
            eyebrow="Sweet words"
            title={
              <>
                Don&apos;t take our word <span className="text-gold">for it</span>
              </>
            }
          />
        </Reveal>
        <div className="mt-12 grid gap-6 lg:grid-cols-3">
          {testimonials.map((t, i) => (
            <Reveal key={t.name} delay={i * 100}>
              <figure
                className={`relative flex h-full flex-col gap-4 rounded-[28px] border border-blush/40 bg-card p-7 shadow-card transition-all duration-300 hover:-translate-y-2 hover:rotate-0 hover:shadow-pop-lg ${
                  i === 1 ? "lg:rotate-2" : i === 2 ? "lg:-rotate-1" : ""
                }`}
              >
                <span className={`washi-tape ${i === 1 ? "pink" : i === 2 ? "mint" : ""}`} />
                <div className="flex items-center gap-1 text-lg text-gold">★★★★★</div>
                <blockquote className="flex-1 leading-relaxed text-ink">“{t.quote}”</blockquote>
                <figcaption className="flex items-center gap-3">
                  <span className="flex h-11 w-11 items-center justify-center rounded-full bg-grad-blush text-xl shadow-sticker">
                    {t.emoji}
                  </span>
                  <div>
                    <div className="font-display font-semibold text-pink-deep">{t.name}</div>
                    <div className="text-xs font-semibold text-ink-soft">{t.role}</div>
                  </div>
                </figcaption>
              </figure>
            </Reveal>
          ))}
        </div>
      </section>

      {/* ───────────── CONNECT WITH US ───────────── */}
      <section className="mx-auto max-w-7xl px-4 pt-24 sm:px-6 lg:px-8">
        <Reveal>
          <div className="relative overflow-hidden rounded-[40px] border border-blush/40 bg-card p-8 shadow-pop-lg sm:p-12">
            <span className="animate-twinkle absolute left-8 top-8 text-xl text-gold">✦</span>
            <span className="animate-twinkle absolute right-10 top-10 text-lg text-pink-dark" style={{ animationDelay: "1s" }}>✧</span>

            <div className="relative flex flex-col items-center gap-4 text-center">
              <span className="flex items-center gap-2 rounded-full border border-blush bg-blush/20 px-4 py-1.5 text-xs font-bold uppercase tracking-widest text-pink-dark">
                📱 Connect with us
              </span>
              <h2 className="font-display text-3xl font-semibold leading-tight text-pink-deep sm:text-4xl">
                We&apos;re one message away{" "}
                <span className="text-shimmer bg-gradient-to-r from-pink-dark via-pink to-gold bg-clip-text text-transparent">
                  💗
                </span>
              </h2>
              <p className="max-w-md text-ink-soft">
                Questions, custom orders or just want to say hi — find us anywhere, any time.
              </p>
            </div>

            <div className="relative mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {[
                {
                  emoji: "📧",
                  label: "Email us",
                  value: "hello.minibow.in@gmail.com",
                  href: "mailto:hello.minibow.in@gmail.com",
                },
                {
                  emoji: "📱",
                  label: "WhatsApp",
                  value: "8282983495",
                  href: "https://wa.me/918282983495",
                },
                {
                  emoji: "📸",
                  label: "Instagram",
                  value: "@mini_bow_love",
                  href: "https://instagram.com/mini_bow_love",
                },
                {
                  emoji: "📘",
                  label: "Facebook",
                  value: "mini_bow_love",
                  href: "https://facebook.com/mini_bow_love",
                },
                {
                  emoji: "▶️",
                  label: "YouTube",
                  value: "@minibowofficial",
                  href: "https://youtube.com/@minibowofficial",
                },
                {
                  emoji: "💌",
                  label: "Inbox",
                  value: "We reply within a day, pinky promise!",
                  href: "/contact",
                },
              ].map((c, i) => (
                <a
                  key={c.label}
                  href={c.href}
                  target={c.href.startsWith("http") ? "_blank" : undefined}
                  rel="noreferrer"
                  className="group flex items-center gap-3.5 rounded-[24px] border border-blush/40 bg-bg px-5 py-4 shadow-card transition-all duration-300 hover:-translate-y-1 hover:border-pink/40 hover:bg-white hover:shadow-pop-lg"
                  style={{ animationDelay: `${i * 60}ms` }}
                >
                  <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-grad-blush text-xl shadow-sticker transition-transform duration-300 group-hover:scale-110 group-hover:-rotate-6">
                    {c.emoji}
                  </span>
                  <span className="min-w-0">
                    <span className="block text-[11px] font-bold uppercase tracking-widest text-ink-soft">
                      {c.label}
                    </span>
                    <span className="block truncate font-display text-sm font-semibold text-pink-deep transition-colors group-hover:text-pink-dark">
                      {c.value}
                    </span>
                  </span>
                </a>
              ))}
            </div>
          </div>
        </Reveal>
      </section>

      {/* ───────────── FINAL CTA ───────────── */}
      <section className="mx-auto max-w-7xl px-4 pt-24 text-center sm:px-6 lg:px-8">
        <Reveal className="flex flex-col items-center gap-6">
          <span className="animate-wiggle text-6xl">🎀</span>
          <h2 className="max-w-2xl font-display text-4xl font-semibold leading-tight text-pink-deep sm:text-5xl">
            Ready to bow-tify your look?
          </h2>
          <p className="max-w-md text-lg text-ink-soft">
            Join the first cuties who make every day a little sweeter.
          </p>
          <Button href="/shop" size="lg">
            Start shopping 💗
          </Button>
        </Reveal>
      </section>
    </>
  );
}
