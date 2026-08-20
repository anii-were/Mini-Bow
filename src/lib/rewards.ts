export const PASSPORT_SIZE = 20;
export const PASSPORT_MIN_ORDER = 199;

export const WHATSAPP_NUMBER = "918282983495";
export const INSTAGRAM_HANDLE = "@mini_bow_love";

export interface Reward {
  at: number;
  emoji: string;
  label: string;
}

// Edit your reward milestones here. Each milestone unlocks once stamps reach `at`.
export const REWARDS: Reward[] = [
  { at: 5, emoji: "🆓", label: "Free Sticker Pack" },
  { at: 10, emoji: "✉️", label: "Free Mystery Envelope" },
  { at: 15, emoji: "🥄", label: "₹199 Mystery Scoop" },
  { at: 20, emoji: "👑", label: "Exclusive Limited Edition Gift" },
];

export function rewardsFor(stamps: number): Reward[] {
  return REWARDS.filter((r) => stamps >= r.at);
}

export function newRewards(prevStamps: number, nextStamps: number): Reward[] {
  return REWARDS.filter((r) => r.at > prevStamps && r.at <= nextStamps);
}

export function nextReward(stamps: number): Reward | null {
  return REWARDS.find((r) => r.at > stamps) ?? null;
}

export function buildPassportMessage(params: {
  orderNumber: string;
  customerId: string;
  stamps: number;
  passportSize: number;
  newlyUnlocked: string[];
}): string {
  const lines = [
    "🎀 Mini Bow Passport Update!",
    "",
    `Your order ${params.orderNumber} has earned you 1 Mini Bow Passport Stamp! 💕`,
    "",
    `📖 Current stamps: ${params.stamps}/${params.passportSize}`,
  ];
  if (params.newlyUnlocked.length > 0) {
    lines.push(`🎁 You've unlocked: ${params.newlyUnlocked.join(", ")}!`);
  }
  lines.push(
    "",
    "Keep collecting your stamps and unlock more Mini Bow rewards! ✨",
    "",
    `🎀 Customer ID: ${params.customerId}`
  );
  return lines.join("\n");
}

export function whatsappLink(number: string, text: string): string {
  const clean = number.replace(/[^0-9]/g, "");
  return `https://wa.me/${clean}?text=${encodeURIComponent(text)}`;
}
