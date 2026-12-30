"use client";
import { create } from "zustand";
import { persist } from "zustand/middleware";
import type { CurrentBook } from "@/lib/ApiClient";

// The catalogue owns price and stock. The copies here fill the screen until
// `refresh` gets the current ones.
export interface CartItem {
  code: string;
  price: number;
  qty: number;
  stock: number;
  titleUa: string;
}

interface CartState {
  add: (item: Omit<CartItem, "qty">, qty?: number) => void;
  clear: () => void;
  items: CartItem[];
  // Takes the API's answer about the books with these codes. One it left out is no
  // longer sold and stays in the cart with no stock. Returns whether a price has
  // changed.
  refresh: (codes: string[], books: CurrentBook[]) => boolean;
  remove: (code: string) => void;
  setQty: (code: string, qty: number) => void;
}

export const useCart = create<CartState>()(
  persist(
    (set, get) => ({
      items: [],
      add: (item, qty = 1) =>
        set((s) => {
          const existing = s.items.find((i) => i.code === item.code);
          if (existing) {
            return {
              items: s.items.map((i) =>
                i.code === item.code
                  ? { ...i, qty: Math.min(i.stock, i.qty + qty) }
                  : i
              ),
            };
          }
          return {
            items: [...s.items, { ...item, qty: Math.min(item.stock, qty) }],
          };
        }),
      refresh: (codes, books) => {
        const { items } = get();
        const byCode = new Map(books.map((b) => [b.code, b]));
        const asked = new Set(codes);
        const next = items.map((item) => {
          // Added while the request was running, so the answer says nothing about it.
          if (!asked.has(item.code)) {
            return item;
          }
          const book = byCode.get(item.code);
          return book
            ? { ...item, price: Number(book.price), stock: book.stock }
            : { ...item, stock: 0 };
        });
        set({ items: next });
        return next.some(({ price }, i) => price !== items[i].price);
      },
      remove: (code) =>
        set((s) => ({ items: s.items.filter((i) => i.code !== code) })),
      setQty: (code, qty) =>
        set((s) => ({
          items: s.items
            .map((i) =>
              i.code === code
                ? { ...i, qty: Math.max(1, Math.min(i.stock, qty)) }
                : i
            )
            .filter((i) => i.qty > 0),
        })),
      clear: () => set({ items: [] }),
    }),
    { name: "ab-cart" }
  )
);

// Another tab, or a later page in this one, may have changed the saved cart. Without
// this, the next change here would save this page's old copy over it.
if (typeof window !== "undefined") {
  window.addEventListener("storage", (e) => {
    if (e.key === useCart.persist.getOptions().name) {
      useCart.persist.rehydrate();
    }
  });
  // A page restored by the Back button missed the changes made while it was away.
  window.addEventListener("pageshow", (e) => {
    if (e.persisted) {
      useCart.persist.rehydrate();
    }
  });
}

// The cart has more copies of the book than the shop.
export const isShort = ({ qty, stock }: CartItem): boolean => qty > stock;

// Selectors, not store methods: a method reads the saved cart during hydration,
// when React expects the empty one the server rendered.
export const cartCount = ({ items }: Pick<CartState, "items">): number =>
  items.reduce((sum, i) => sum + i.qty, 0);

export const cartSubtotal = ({ items }: Pick<CartState, "items">): number =>
  items.reduce((sum, i) => sum + i.qty * i.price, 0);

// Whether the API would refuse to order the cart as it is.
export const hasShortage = ({ items }: Pick<CartState, "items">): boolean =>
  items.some(isShort);
