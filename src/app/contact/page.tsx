import type { Metadata } from "next";
import Button from "@/components/ui/Button";
import Reveal from "@/components/ui/Reveal";
import SectionTitle from "@/components/ui/SectionTitle";

export const metadata: Metadata = {
  title: "Contact",
  description: "Say hi to Mini Bow — we'd love to hear from you.",
};

const channels = [
  {
    emoji: "📧",
    label: "Email us",
    value: "hello.minibow.in@gmail.com",
    href: "mailto:hello.minibow.in@gmail.com",
    hint: "Orders, custom bows, press & collabs",
  },
  {
    emoji: "📱",
    label: "WhatsApp",
    value: "8282983495",
    href: "https://wa.me/918282983495",
    hint: "Fastest replies, 9am–9pm IST",
  },
  {
    emoji: "📸",
    label: "Instagram",
    value: "@mini_bow_love",
    href: "https://instagram.com/mini_bow_love",
    hint: "DM us cute pics of your bows",
  },
  {
    emoji: "📘",
    label: "Facebook",
    value: "mini_bow_love",
    href: "https://facebook.com/mini_bow_love",
    hint: "Join the bow besties community",
  },
  {
    emoji: "▶️",
    label: "YouTube",
    value: "@minibowofficial",
    href: "https://youtube.com/@minibowofficial",
    hint: "Unboxings, hauls & tutorials",
  },
  {
    emoji: "💌",
    label: "Inbox",
    value: "We reply within a day, pinky promise!",
    href: "/track-order",
    hint: "Got a tracking question? Check your order first",
  },
];

const faqs = [
  {
    emoji: "🚚",
    q: "How long does shipping take?",
    a: "Orders are packed with love within 1–2 days. Most deliveries arrive in 3–7 days depending on your zone.",
  },
  {
    emoji: "🔄",
    q: "Can I return a bow?",
    a: "Yes! We offer a no-fuss 7-day return window. Just message us on WhatsApp with your order number.",
  },
  {
    emoji: "🛂",
    q: "How do I use my Mini Bow Passport?",
    a: "Orders above ₹199 come with a FREE passport + 1 stamp. Fill 20 stamps to unlock rewards — every purchase counts!",
  },
  {
    emoji: "🎀",
    q: "Do you take custom orders?",
    a: "We love custom bows for birthdays, weddings & events. Email or DM us with your idea and budget.",
  },
];

export default function ContactPage() {
  return (
    <div className="bg-grad-blush-soft">
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <Reveal>
          <SectionTitle
            eyebrow="Say hello"
            title={
              <>
                We&apos;re one{" "}
                <span className="text-shimmer bg-gradient-to-r from-pink-dark via-pink to-gold bg-clip-text text-transparent">
                  message
                </span>{" "}
                away 💗
              </>
            }
            subtitle="Questions, custom orders or just want to say hi — find us anywhere, any time."
          />
        </Reveal>

        {/* channels */}
        <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {channels.map((c, i) => (
            <Reveal key={c.label} delay={(i % 3) * 90}>
              <a
                href={c.href}
                target={c.href.startsWith("http") ? "_blank" : undefined}
                rel="noreferrer"
                className="group flex h-full flex-col gap-3 rounded-[28px] border border-blush/40 bg-card p-6 shadow-card transition-all duration-300 hover:-translate-y-1 hover:border-pink/40 hover:bg-white hover:shadow-pop-lg"
              >
                <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-grad-blush text-xl shadow-sticker transition-transform duration-300 group-hover:scale-110 group-hover:-rotate-6">
                  {c.emoji}
                </span>
                <div>
                  <p className="text-[11px] font-bold uppercase tracking-widest text-ink-soft">{c.label}</p>
                  <p className="mt-0.5 font-display text-lg font-semibold text-pink-deep transition-colors group-hover:text-pink-dark">
                    {c.value}
                  </p>
                </div>
                <p className="mt-auto text-sm font-semibold text-ink-soft">{c.hint}</p>
              </a>
            </Reveal>
          ))}
        </div>

        {/* faqs */}
        <section className="mt-20">
          <Reveal>
            <SectionTitle
              eyebrow="Quick answers"
              title={
                <>
                  Little <span className="text-gold">FAQs</span>
                </>
              }
            />
          </Reveal>
          <div className="mt-10 grid gap-4 sm:grid-cols-2">
            {faqs.map((f, i) => (
              <Reveal key={f.q} delay={(i % 2) * 90}>
                <div className="flex h-full flex-col gap-2 rounded-[28px] border border-blush/40 bg-card p-6 shadow-card transition-all duration-300 hover:-translate-y-1 hover:shadow-pop-lg">
                  <div className="flex items-center gap-3">
                    <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-2xl bg-gold-soft text-lg shadow-sticker">
                      {f.emoji}
                    </span>
                    <h3 className="font-display text-lg font-semibold text-pink-deep">{f.q}</h3>
                  </div>
                  <p className="text-sm leading-relaxed text-ink-soft">{f.a}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </section>

        <Reveal className="mt-16 flex justify-center">
          <Button href="https://wa.me/918282983495" size="lg">
            Chat on WhatsApp 📱
          </Button>
        </Reveal>
      </div>
    </div>
  );
}
