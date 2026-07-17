import { create } from "zustand";
import { persist } from "zustand/middleware";
import type { Product, SortOption } from "../types/product";
import { SEED_PRODUCTS } from "../lib/seedProducts";
import { ensureUniqueSlug, slugify } from "../utils/slug";

function migrateProduct(p: Product & { slug?: string }, existingSlugs: string[]): Product {
  if (p.slug) return p as Product;
  const slug = ensureUniqueSlug(p.name, existingSlugs);
  existingSlugs.push(slug);
  return { ...p, slug };
}

function migrateProducts(products: (Product & { slug?: string })[]): Product[] {
  const slugs: string[] = [];
  return products.map((p) => migrateProduct(p, slugs));
}

interface StoreState {
  products: Product[];
  favorites: string[];
  cart: Record<string, number>;
  search: string;
  category: string;
  sort: SortOption;
  searchHistory: string[];
  recentlyViewed: string[];
  addProduct: (p: Omit<Product, "id" | "slug" | "createdAt">) => Product;
  updateProduct: (id: string, updates: Partial<Omit<Product, "id" | "createdAt">>) => void;
  removeProduct: (id: string) => void;
  toggleFavorite: (id: string) => void;
  addToCart: (id: string) => void;
  removeFromCart: (id: string) => void;
  updateCartQuantity: (id: string, qty: number) => void;
  setSearch: (s: string) => void;
  setCategory: (c: string) => void;
  setSort: (s: SortOption) => void;
  addSearchHistory: (query: string) => void;
  addRecentlyViewed: (id: string) => void;
  getProductBySlug: (slug: string) => Product | undefined;
  getProductById: (id: string) => Product | undefined;
}

export const useStore = create<StoreState>()(
  persist(
    (set, get) => ({
      products: migrateProducts(SEED_PRODUCTS),
      favorites: [],
      cart: {},
      search: "",
      category: "All",
      sort: "newest",
      searchHistory: [],
      recentlyViewed: [],

      getProductBySlug: (slug) => get().products.find((p) => p.slug === slug),
      getProductById: (id) => get().products.find((p) => p.id === id),

      addProduct: (p) => {
        const existingSlugs = get().products.map((x) => x.slug);
        const slug = ensureUniqueSlug(p.name, existingSlugs);
        const product: Product = {
          ...p,
          id: `p-${Date.now()}`,
          slug,
          createdAt: Date.now(),
        };
        set((state) => ({ products: [product, ...state.products] }));
        return product;
      },

      updateProduct: (id, updates) =>
        set((state) => {
          const products = state.products.map((p) => {
            if (p.id !== id) return p;
            const next = { ...p, ...updates };
            if (updates.name && updates.name !== p.name) {
              const otherSlugs = state.products.filter((x) => x.id !== id).map((x) => x.slug);
              next.slug = ensureUniqueSlug(updates.name, otherSlugs);
            }
            return next;
          });
          return { products };
        }),

      removeProduct: (id) =>
        set((state) => {
          const nextCart = { ...state.cart };
          delete nextCart[id];
          return {
            products: state.products.filter((p) => p.id !== id),
            favorites: state.favorites.filter((f) => f !== id),
            cart: nextCart,
            recentlyViewed: state.recentlyViewed.filter((r) => r !== id),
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

      updateCartQuantity: (id, qty) =>
        set((state) => {
          const next = { ...state.cart };
          if (qty <= 0) {
            delete next[id];
          } else {
            next[id] = qty;
          }
          return { cart: next };
        }),

      setSearch: (search) => set({ search }),
      setCategory: (category) => set({ category }),
      setSort: (sort) => set({ sort }),

      addSearchHistory: (query) => {
        const q = query.trim();
        if (!q) return;
        set((state) => ({
          searchHistory: [q, ...state.searchHistory.filter((h) => h !== q)].slice(0, 10),
        }));
      },

      addRecentlyViewed: (id) =>
        set((state) => ({
          recentlyViewed: [id, ...state.recentlyViewed.filter((r) => r !== id)].slice(0, 12),
        })),
    }),
    {
      name: "lumina-store",
      partialize: (s) => ({
        products: s.products,
        favorites: s.favorites,
        cart: s.cart,
        searchHistory: s.searchHistory,
        recentlyViewed: s.recentlyViewed,
      }),
      onRehydrateStorage: () => (state) => {
        if (state) {
          state.products = migrateProducts(state.products);
        }
      },
    },
  ),
);

export function categorySlug(category: string): string {
  return slugify(category);
}
