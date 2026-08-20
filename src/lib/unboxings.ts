export interface UnboxingReel {
  id: string;
  customer: string;
  productName: string;
  productSlug: string;
  emoji: string;
  gradient: string;
  caption: string;
  videoUrl?: string;
}

export const UNBOXING_REELS: UnboxingReel[] = [
  {
    id: "u1",
    customer: "Aisha from Delhi",
    productName: "Strawberry Crush Bow",
    productSlug: "strawberry-crush-bow",
    emoji: "🍓",
    gradient: "linear-gradient(135deg, #ffd9c9 0%, #f8c8dc 55%, #ffb3c1 100%)",
    caption: "Package day! 🎀✨",
    videoUrl: "",
  },
  {
    id: "u2",
    customer: "Meera from Mumbai",
    productName: "Sweet Pea Surprise Box",
    productSlug: "sweet-pea-surprise-box",
    emoji: "🎁",
    gradient: "linear-gradient(135deg, #ffe4ee 0%, #f8c8dc 50%, #ffd9c9 100%)",
    caption: "Mystery box reveal! 😍",
    videoUrl: "",
  },
  {
    id: "u3",
    customer: "Ritika from Bengaluru",
    productName: "Cutie Pie Deluxe Scoop",
    productSlug: "cutie-pie-deluxe-scoop",
    emoji: "🥄",
    gradient: "linear-gradient(135deg, #ffe4ee 0%, #f3e3c0 50%, #ffd9c9 100%)",
    caption: "Mystery Scoop unboxing! 🥤",
    videoUrl: "",
  },
  {
    id: "u4",
    customer: "Tanvi from Pune",
    productName: "Flower Friends Sticker Pack",
    productSlug: "flower-friends-sticker-pack",
    emoji: "🌸",
    gradient: "linear-gradient(135deg, #ffe4ee 0%, #ffd9c9 50%, #bfe3cf 100%)",
    caption: "So cute, I squealed 💕",
    videoUrl: "",
  },
  {
    id: "u5",
    customer: "Sanya from Jaipur",
    productName: "Charmie Classic Scoop",
    productSlug: "charmie-classic-scoop",
    emoji: "🥄",
    gradient: "linear-gradient(135deg, #ffe4ee 0%, #f3e3c0 50%, #ffd9c9 100%)",
    caption: "The packaging!! ✨💗",
    videoUrl: "",
  },
  {
    id: "u6",
    customer: "Ira from Chennai",
    productName: "Princess Cuties Sticker Pack",
    productSlug: "princess-cuties-sticker-pack",
    emoji: "👑",
    gradient: "linear-gradient(135deg, #fde7f1 0%, #f8c8dc 55%, #f3e3c0 100%)",
    caption: "10/10 would order again 🎀",
    videoUrl: "",
  },
];

export const UNBOXING_TAG = "#MiniBowUnboxing";
export const UNBOXING_INSTAGRAM = "https://instagram.com/mini_bow_love";
export const UNBOXING_WHATSAPP =
  "https://wa.me/918282983495?text=" +
  encodeURIComponent(
    "Hi Mini Bow! 🎀 Here's my unboxing reel — I'd love to be featured on the website! ✨ #MiniBowUnboxing"
  );
