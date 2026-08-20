export const SHIPPING_FREE_OVER = 999;
export const DEFAULT_SHIPPING_CHARGE = 49;

export interface ShippingZone {
  id: string;
  label: string;
  charge: number;
  eta: string;
  states: string[];
}

// Edit the charges below to match your courier rates.
// Every state is matched to a zone (lowercased, no dots).
export const shippingZones: ShippingZone[] = [
  {
    id: "north",
    label: "North India",
    charge: 49,
    eta: "3–5 days",
    states: [
      "delhi",
      "haryana",
      "punjab",
      "rajasthan",
      "uttar pradesh",
      "uttarakhand",
      "himachal pradesh",
      "jammu & kashmir",
      "ladakh",
      "chandigarh",
    ],
  },
  {
    id: "west",
    label: "West India",
    charge: 59,
    eta: "2–4 days",
    states: [
      "maharashtra",
      "gujarat",
      "goa",
      "madhya pradesh",
      "chhattisgarh",
      "dadra & nagar haveli and daman & diu",
    ],
  },
  {
    id: "south",
    label: "South India",
    charge: 69,
    eta: "3–5 days",
    states: ["karnataka", "telangana", "andhra pradesh", "tamil nadu", "kerala", "puducherry"],
  },
  {
    id: "east",
    label: "East India",
    charge: 79,
    eta: "4–6 days",
    states: ["west bengal", "bihar", "jharkhand", "odisha"],
  },
  {
    id: "northeast",
    label: "North-East India",
    charge: 99,
    eta: "5–8 days",
    states: [
      "assam",
      "sikkim",
      "arunachal pradesh",
      "nagaland",
      "manipur",
      "mizoram",
      "tripura",
      "meghalaya",
    ],
  },
  {
    id: "remote",
    label: "Islands",
    charge: 129,
    eta: "7–10 days",
    states: ["andaman & nicobar islands", "lakshadweep"],
  },
];

export const INDIAN_STATES: string[] = [
  "Andaman & Nicobar Islands",
  "Andhra Pradesh",
  "Arunachal Pradesh",
  "Assam",
  "Bihar",
  "Chandigarh",
  "Chhattisgarh",
  "Dadra & Nagar Haveli and Daman & Diu",
  "Delhi",
  "Goa",
  "Gujarat",
  "Haryana",
  "Himachal Pradesh",
  "Jammu & Kashmir",
  "Jharkhand",
  "Karnataka",
  "Kerala",
  "Ladakh",
  "Lakshadweep",
  "Madhya Pradesh",
  "Maharashtra",
  "Manipur",
  "Meghalaya",
  "Mizoram",
  "Nagaland",
  "Odisha",
  "Puducherry",
  "Punjab",
  "Rajasthan",
  "Sikkim",
  "Tamil Nadu",
  "Telangana",
  "Tripura",
  "Uttar Pradesh",
  "Uttarakhand",
  "West Bengal",
];

const aliases: Record<string, string> = {
  "new delhi": "delhi",
  "nct of delhi": "delhi",
  "j&k": "jammu & kashmir",
  "jammu and kashmir": "jammu & kashmir",
  "arunachal": "arunachal pradesh",
  "up": "uttar pradesh",
  "uttaranchal": "uttarakhand",
  "uk": "uttarakhand",
  "mp": "madhya pradesh",
  "cg": "chhattisgarh",
  "ap": "andhra pradesh",
  "tn": "tamil nadu",
  "wb": "west bengal",
  "del": "delhi",
  "mh": "maharashtra",
  "gj": "gujarat",
  "ka": "karnataka",
  "kl": "kerala",
  "ts": "telangana",
  "rj": "rajasthan",
  "pb": "punjab",
  "hr": "haryana",
};

export function normalizeState(state: string): string {
  const s = state.trim().toLowerCase().replace(/\./g, "").replace(/\s+/g, " ");
  return aliases[s] ?? s;
}

export function zoneForState(state: string): ShippingZone | null {
  const s = normalizeState(state);
  if (!s) return null;
  return shippingZones.find((z) => z.states.includes(s)) ?? null;
}

export function estimateShipping(subtotal: number, state?: string): number {
  if (subtotal >= SHIPPING_FREE_OVER) return 0;
  if (subtotal === 0) return 0;
  const zone = state ? zoneForState(state) : null;
  return zone ? zone.charge : DEFAULT_SHIPPING_CHARGE;
}
