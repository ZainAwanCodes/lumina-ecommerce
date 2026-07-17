import { Lightbulb, Headphones, Shirt, Watch, Sparkles, Home, Flame } from "lucide-react";
import { CATEGORIES } from "../lib/validation";
import { categoryToSlug } from "./slug";

export const CATEGORY_META = [
  { name: "Lighting", icon: Lightbulb, gradient: "from-amber-100 to-orange-200", ring: "ring-amber-200/60", count: 24 },
  { name: "Audio", icon: Headphones, gradient: "from-indigo-100 to-purple-200", ring: "ring-indigo-200/60", count: 18 },
  { name: "Textiles", icon: Shirt, gradient: "from-rose-100 to-pink-200", ring: "ring-rose-200/60", count: 32 },
  { name: "Wearables", icon: Watch, gradient: "from-sky-100 to-cyan-200", ring: "ring-sky-200/60", count: 15 },
  { name: "Aroma", icon: Flame, gradient: "from-emerald-100 to-teal-200", ring: "ring-emerald-200/60", count: 12 },
  { name: "Objects", icon: Home, gradient: "from-violet-100 to-fuchsia-200", ring: "ring-violet-200/60", count: 27 },
] as const;

export { CATEGORIES };

export function getCategoryBySlug(slug: string) {
  return CATEGORY_META.find((c) => categoryToSlug(c.name) === slug) ?? null;
}

export function isValidCategorySlug(slug: string): boolean {
  return CATEGORIES.some((c) => categoryToSlug(c) === slug);
}
