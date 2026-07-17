import type { Product, SortOption } from "../types/product";

export interface FilterParams {
  search?: string;
  category?: string;
  sort?: SortOption;
  min?: number;
  max?: number;
}

export function filterProducts(products: Product[], params: FilterParams): Product[] {
  let list = products;

  const category = params.category?.trim();
  if (category && category !== "All") {
    list = list.filter((p) => p.category === category);
  }

  const search = params.search?.trim();
  if (search) {
    const q = search.toLowerCase();
    list = list.filter(
      (p) =>
        p.name.toLowerCase().includes(q) ||
        p.brand.toLowerCase().includes(q) ||
        p.category.toLowerCase().includes(q) ||
        p.slug.includes(q),
    );
  }

  if (params.min != null) {
    list = list.filter((p) => p.price >= params.min!);
  }
  if (params.max != null) {
    list = list.filter((p) => p.price <= params.max!);
  }

  const sorted = [...list];
  switch (params.sort ?? "newest") {
    case "newest":
      sorted.sort((a, b) => b.createdAt - a.createdAt);
      break;
    case "oldest":
      sorted.sort((a, b) => a.createdAt - b.createdAt);
      break;
    case "price-asc":
      sorted.sort((a, b) => a.price - b.price);
      break;
    case "price-desc":
      sorted.sort((a, b) => b.price - a.price);
      break;
    case "name":
      sorted.sort((a, b) => a.name.localeCompare(b.name));
      break;
  }

  return sorted;
}
