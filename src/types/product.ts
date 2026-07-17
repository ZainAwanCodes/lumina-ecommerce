export interface Product {
  id: string;
  slug: string;
  name: string;
  category: string;
  price: number;
  stock: number;
  image: string;
  rating: number;
  description: string;
  brand: string;
  discount?: number;
  createdAt: number;
}

export interface ProductModalState {
  from?: string;
  modal?: boolean;
}

export type SortOption = "newest" | "oldest" | "price-asc" | "price-desc" | "name";