export type Category =
  | "Classic Bows"
  | "Party Bows"
  | "Hair Clips"
  | "Gift Sets"
  | "Stickers"
  | "Mystery";

export interface Product {
  id: string;
  slug: string;
  name: string;
  tagline: string;
  description: string;
  price: number;
  compareAtPrice?: number;
  category: Category;
  emoji: string;
  gradient: string;
  image?: string;
  rating: number;
  reviews: number;
  badge?: "Bestseller" | "New" | "Sale";
  featured: boolean;
  tags: string[];
}

export interface CategoryMeta {
  name: Category;
  emoji: string;
  gradient: string;
  blurb: string;
}

export type OrderStatus = "placed" | "packed" | "shipped" | "delivered";

export interface OrderPassport {
  customerId: string;
  hasPassport: boolean;
  passportNumber: string | null;
  stampsEarned: number;
  stampsAfter: number;
  passportSize: number;
  newlyUnlocked: string[];
}

export interface OrderSummary {
  orderNumber: string;
  status: OrderStatus;
  items: { slug: string; name: string; emoji: string; price: number; qty: number }[];
  subtotal: number;
  discount: number;
  shipping: number;
  total: number;
  coupon: string | null;
  paymentMethod: string;
  payment: { status: "pending" | "paid" | "failed"; paidAt: string | null } | null;
  customerName: string;
  placedAt: string;
  passport: OrderPassport | null;
}

export interface AdminOrder extends OrderSummary {
  email: string;
  phone: string;
  whatsapp?: string;
  address: string;
  city: string;
  state: string;
  pincode: string;
}

export interface Customer {
  customerId: string;
  name: string;
  whatsapp: string;
  email: string;
  passportActive: boolean;
  stamps: number;
  ordersCount: number;
  lastOrderAt: string | null;
  createdAt: string;
}

export interface CustomerSummary {
  customerId: string;
  name: string;
  passportActive: boolean;
  stamps: number;
}

export interface GoldenTicket {
  code: string;
  status: "valid" | "redeemed";
  prize: string | null;
  orderNumber: string | null;
  note: string;
  redeemedAt: string | null;
  createdAt: string;
}
