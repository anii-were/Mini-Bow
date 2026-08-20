"use client";

const socials = [
  { icon: "📸", label: "Instagram", href: "https://instagram.com/mini_bow_love" },
  { icon: "📘", label: "Facebook", href: "https://facebook.com/mini_bow_love" },
  { icon: "▶️", label: "YouTube", href: "https://youtube.com/@minibowofficial" },
  { icon: "📱", label: "WhatsApp", href: "https://wa.me/918282983495" },
];

export default function SocialLinks() {
  return (
    <div className="flex gap-2">
      {socials.map((s) => (
        <a
          key={s.label}
          href={s.href}
          target="_blank"
          rel="noreferrer"
          aria-label={s.label}
          className="hover-wobble flex h-10 w-10 items-center justify-center rounded-full border border-blush bg-white text-base shadow-sticker transition-colors hover:border-pink hover:bg-blush/30"
        >
          {s.icon}
        </a>
      ))}
    </div>
  );
}
