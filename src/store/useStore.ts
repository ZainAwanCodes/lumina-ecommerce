import { create } from "zustand";
import { persist } from "zustand/middleware";
import type { Product, SortOption } from "../types/product";
import { SEED_PRODUCTS } from "../lib/seedProducts";

interface StoreState {
  products: Product[];
  favorites: string[];
  cart: Record<string, number>;
  search: string;
  category: string;
  sort: SortOption;
  addProduct: (p: Omit<Product, "id" | "createdAt">) => void;
  removeProduct: (id: string) => void;
  toggleFavorite: (id: string) => void;
  addToCart: (id: string) => void;
  removeFromCart: (id: string) => void;
  setSearch: (s: string) => void;
  setCategory: (c: string) => void;
  setSort: (s: SortOption) => void;
}

export const useStore = create<StoreState>()(
  persist(
    (set) => ({
      products: SEED_PRODUCTS,
      favorites: [],
      cart: {},
      search: "",
      category: "All",
      sort: "newest",
      addProduct: (p) =>
        set((state) => ({
          products: [
            {
              ...p,
              id: `p-${Date.now()}`,
              createdAt: Date.now(),
            },
            ...state.products,
          ],
        })),
      removeProduct: (id) =>
        set((state) => {
          const nextCart = { ...state.cart };
          delete nextCart[id];
          return {
            products: state.products.filter((p) => p.id !== id),
            favorites: state.favorites.filter((f) => f !== id),
            cart: nextCart,
          };
        }),
      toggleFavorite: (id) =>
        set((state) => ({
          favorites: state.favorites.includes(id)
            ? state.favorites.filter((f) => f !== id)
            : [...state.favorites, id],
        })),
      addToCart: (id) =>
        set((state) => ({
          cart: { ...state.cart, [id]: (state.cart[id] ?? 0) + 1 },
        })),
      removeFromCart: (id) =>
        set((state) => {
          const next = { ...state.cart };
          delete next[id];
          return { cart: next };
        }),
      setSearch: (search) => set({ search }),
      setCategory: (category) => set({ category }),
      setSort: (sort) => set({ sort }),
    }),
    {
      name: "lumina-store",
      partialize: (s) => ({
        products: s.products,
        favorites: s.favorites,
        cart: s.cart,
      }),
    },
  ),
);