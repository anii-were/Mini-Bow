"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useReducer,
  useState,
  type ReactNode,
} from "react";
import { computeTotals, type CouponCode } from "./coupons";
import type { Product } from "./types";

export interface CartLine {
  product: Product;
  qty: number;
}

interface Toast {
  id: string;
  message: string;
  emoji: string;
  leaving?: boolean;
}

interface StoreState {
  cart: CartLine[];
  wishlist: string[];
  coupon: CouponCode | null;
}

type Action =
  | { type: "ADD"; product: Product; qty: number }
  | { type: "REMOVE"; id: string }
  | { type: "SET_QTY"; id: string; qty: number }
  | { type: "CLEAR" }
  | { type: "TOGGLE_WISH"; id: string }
  | { type: "SET_COUPON"; code: CouponCode | null };

const initialState: StoreState = {
  cart: [],
  wishlist: [],
  coupon: null,
};

const STORAGE_KEY = "mini-bow-store";

function loadState(): StoreState {
  if (typeof window === "undefined") return initialState;
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return initialState;
    const parsed = JSON.parse(raw) as Partial<StoreState>;
    if (Array.isArray(parsed.cart) && Array.isArray(parsed.wishlist)) {
      return {
        cart: parsed.cart.filter(
          (l): l is CartLine => !!l && !!l.product && typeof l.qty === "number"
        ),
        wishlist: parsed.wishlist.filter((id): id is string => typeof id === "string"),
        coupon: parsed.coupon ?? null,
      };
    }
  } catch {
    /* corrupted storage — start fresh */
  }
  return initialState;
}

function reducer(state: StoreState, action: Action): StoreState {
  switch (action.type) {
    case "ADD": {
      const existing = state.cart.find((l) => l.product.id === action.product.id);
      if (existing) {
        return {
          ...state,
          cart: state.cart.map((l) =>
            l.product.id === action.product.id
              ? { ...l, qty: Math.min(10, l.qty + action.qty) }
              : l
          ),
        };
      }
      return {
        ...state,
        cart: [...state.cart, { product: action.product, qty: action.qty }],
      };
    }
    case "REMOVE":
      return { ...state, cart: state.cart.filter((l) => l.product.id !== action.id) };
    case "SET_QTY":
      return {
        ...state,
        cart: state.cart.map((l) =>
          l.product.id === action.id
            ? { ...l, qty: Math.max(0, Math.min(10, action.qty)) }
            : l
        ),
      };
    case "CLEAR":
      return { ...state, cart: [], coupon: null };
    case "TOGGLE_WISH":
      return {
        ...state,
        wishlist: state.wishlist.includes(action.id)
          ? state.wishlist.filter((id) => id !== action.id)
          : [...state.wishlist, action.id],
      };
    case "SET_COUPON":
      return { ...state, coupon: action.code };
    default:
      return state;
  }
}

interface StoreValue extends StoreState {
  cartCount: number;
  wishlistCount: number;
  subtotal: number;
  discount: number;
  shipping: number;
  total: number;
  addToCart: (product: Product, qty?: number) => void;
  removeFromCart: (id: string) => void;
  setQty: (id: string, qty: number) => void;
  clearCart: () => void;
  toggleWishlist: (id: string) => void;
  isWished: (id: string) => boolean;
  setCoupon: (code: CouponCode | null) => void;
  pushToast: (message: string, emoji?: string) => void;
}

const StoreContext = createContext<StoreValue | null>(null);

export function StoreProvider({ children }: { children: ReactNode }) {
  const [state, dispatch] = useReducer(reducer, undefined, loadState);
  const [toasts, setToasts] = useState<Toast[]>([]);

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch {
      /* storage unavailable */
    }
  }, [state]);

  const pushToast = useCallback((message: string, emoji = "💗") => {
    const id = Math.random().toString(36).slice(2);
    setToasts((t) => [...t, { id, message, emoji }]);
    window.setTimeout(() => {
      setToasts((t) => t.map((x) => (x.id === id ? { ...x, leaving: true } : x)));
    }, 2200);
    window.setTimeout(() => {
      setToasts((t) => t.filter((x) => x.id !== id));
    }, 2550);
  }, []);

  const value = useMemo<StoreValue>(() => {
    const cartCount = state.cart.reduce((sum, l) => sum + l.qty, 0);
    const subtotal = state.cart.reduce((sum, l) => sum + l.product.price * l.qty, 0);
    const totals = computeTotals(subtotal, state.coupon);
    return {
      ...state,
      cartCount,
      wishlistCount: state.wishlist.length,
      subtotal: totals.subtotal,
      discount: totals.discount,
      shipping: totals.shipping,
      total: totals.total,
      addToCart: (product, qty = 1) => {
        dispatch({ type: "ADD", product, qty });
        pushToast(`${product.name} added to cart`, "🛍️");
      },
      removeFromCart: (id) => dispatch({ type: "REMOVE", id }),
      setQty: (id, qty) => dispatch({ type: "SET_QTY", id, qty }),
      clearCart: () => {
        dispatch({ type: "CLEAR" });
        pushToast("Order placed. Yay!", "🎉");
      },
      toggleWishlist: (id) => dispatch({ type: "TOGGLE_WISH", id }),
      isWished: (id) => state.wishlist.includes(id),
      setCoupon: (code) => dispatch({ type: "SET_COUPON", code }),
      pushToast,
    };
  }, [state, pushToast]);

  return (
    <StoreContext.Provider value={value}>
      {children}

      {/* toast stack */}
      <div className="pointer-events-none fixed bottom-6 left-1/2 z-[70] flex w-max max-w-[92vw] -translate-x-1/2 flex-col items-center gap-2">
        {toasts.map((t) => (
          <div
            key={t.id}
            className={`relative flex items-center gap-2.5 overflow-hidden rounded-full border border-blush bg-white px-5 py-3 font-display text-sm font-semibold text-pink-deep shadow-pop-lg ${
              t.leaving ? "toast-out" : "toast-pop"
            }`}
          >
            <span className="animate-wiggle text-lg">{t.emoji}</span>
            {t.message}
            {!t.leaving && <span className="toast-timer" />}
          </div>
        ))}
      </div>
    </StoreContext.Provider>
  );
}

export function useStore(): StoreValue {
  const ctx = useContext(StoreContext);
  if (!ctx) throw new Error("useStore must be used inside <StoreProvider>");
  return ctx;
}
