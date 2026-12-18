import { create } from "zustand";
import { persist } from "zustand/middleware";
import type { Product } from "../types";
import { salePriceOf } from "../lib/format";

export interface CartItem {
  productId: string;
  name: string;
  image: string;
  price: number;
  salePrice: number;
  qty: number;
  stock: number;
}

interface CartState {
  items: CartItem[];
  add: (product: Product, qty?: number) => { ok: boolean; message: string };
  setQty: (productId: string, qty: number) => void;
  remove: (productId: string) => void;
  clear: () => void;
}

export const useCart = create<CartState>()(
  persist(
    (set, get) => ({
      items: [],

      add: (product, qty = 1) => {
        const salePrice = salePriceOf(product.price, product.discount);
        const existing = get().items.find((i) => i.productId === product.id);

        if (product.stock <= 0) {
          return { ok: false, message: `"${product.name}" is out of stock.` };
        }

        const currentQty = existing?.qty ?? 0;
        const nextQty = currentQty + qty;

        if (nextQty > product.stock) {
          return {
            ok: false,
            message: `Only ${product.stock} unit(s) of "${product.name}" available.`,
          };
        }

        set((state) => ({
          items: existing
            ? state.items.map((i) =>
                i.productId === product.id ? { ...i, qty: nextQty } : i
              )
            : [
                ...state.items,
                {
                  productId: product.id,
                  name: product.name,
                  image: product.image,
                  price: product.price,
                  salePrice,
                  qty,
                  stock: product.stock,
                },
              ],
        }));
        return { ok: true, message: `"${product.name}" added to cart.` };
      },

      setQty: (productId, qty) =>
        set((state) => ({
          items: state.items.map((i) =>
            i.productId === productId
              ? { ...i, qty: Math.max(1, Math.min(qty, i.stock)) }
              : i
          ),
        })),

      remove: (productId) =>
        set((state) => ({
          items: state.items.filter((i) => i.productId !== productId),
        })),

      clear: () => set({ items: [] }),
    }),
    { name: "arxolon:cart" }
  )
);

export const cartCount = (items: CartItem[]) =>
  items.reduce((sum, i) => sum + i.qty, 0);

export const cartSubtotal = (items: CartItem[]) =>
  items.reduce((sum, i) => sum + i.salePrice * i.qty, 0);
