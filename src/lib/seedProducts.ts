import type { Product } from "../types/product";
import { slugify } from "../utils/slug";

const now = Date.now();

function seed(p: Omit<Product, "slug"> & { slug?: string }): Product {
  return { ...p, slug: p.slug ?? slugify(p.name) };
}

export const SEED_PRODUCTS: Product[] = [
  seed({
    id: "p-1",
    name: "Aura Glass Globe",
    category: "Lighting",
    price: 420,
    stock: 12,
    image:
      "https://images.unsplash.com/photo-1507473885765-e6ed057f782c?auto=format&fit=crop&w=1000&q=80",
    rating: 4.9,
    description:
      "Hand-blown crystalline globe with dimmable warm LED core. Cast a soft halo across any surface.",
    brand: "Lumina",
    createdAt: now - 10_000,
  }),
  seed({
    id: "p-2",
    name: "Tidal Ceramic Vase",
    category: "Objects",
    price: 185,
    stock: 8,
    image:
      "https://images.unsplash.com/photo-1578500494198-246f612d3b3d?auto=format&fit=crop&w=1000&q=80",
    rating: 4.8,
    description: "Sculptural organic vessel thrown by hand in soft ivory clay.",
    brand: "Aoyama",
    createdAt: now - 20_000,
  }),
  seed({
    id: "p-3",
    name: "Obsidian Studio One",
    category: "Audio",
    price: 449,
    stock: 24,
    image:
      "https://images.unsplash.com/photo-1583394838336-acd977736f90?auto=format&fit=crop&w=1000&q=80",
    rating: 4.7,
    description: "Reference-grade studio headphones with cast aluminium cups.",
    brand: "North",
    createdAt: now - 30_000,
  }),
  seed({
    id: "p-4",
    name: "Nord Merino Throw",
    category: "Textiles",
    price: 260,
    stock: 15,
    image:
      "https://images.unsplash.com/photo-1600369672770-985fd30004eb?auto=format&fit=crop&w=1000&q=80",
    rating: 4.6,
    description: "Chunky-knit merino throw woven in a family mill in Portugal.",
    brand: "Fjord",
    createdAt: now - 40_000,
  }),
  seed({
    id: "p-5",
    name: "Nexus Biometric Ring",
    category: "Wearables",
    price: 299,
    stock: 6,
    image:
      "https://images.unsplash.com/photo-1611591437281-460bfbe1220a?auto=format&fit=crop&w=1000&q=80",
    rating: 4.5,
    description: "Invisible health tracking in a titanium band. 7-day battery.",
    brand: "Nexus",
    discount: 10,
    createdAt: now - 50_000,
  }),
  seed({
    id: "p-6",
    name: "Tempo Ash Clock",
    category: "Objects",
    price: 195,
    stock: 20,
    image:
      "https://images.unsplash.com/photo-1508962914676-134849a727f0?auto=format&fit=crop&w=1000&q=80",
    rating: 4.8,
    description: "Solid ash and brushed brass — silent movement.",
    brand: "Studio Ito",
    createdAt: now - 60_000,
  }),
  seed({
    id: "p-7",
    name: "Ether Parfum 30ml",
    category: "Aroma",
    price: 145,
    stock: 34,
    image:
      "https://images.unsplash.com/photo-1541643600914-78b084683601?auto=format&fit=crop&w=1000&q=80",
    rating: 4.9,
    description: "Sandalwood, bergamot, and quiet cedar. A soft trail.",
    brand: "Aether",
    createdAt: now - 70_000,
  }),
  seed({
    id: "p-8",
    name: "Beam Cinema Portable",
    category: "Audio",
    price: 899,
    stock: 4,
    image:
      "https://images.unsplash.com/photo-1478720568477-152d9b164e26?auto=format&fit=crop&w=1000&q=80",
    rating: 4.7,
    description: "Pocket 4K projector with self-focusing HDR optics.",
    brand: "Beam",
    createdAt: now - 80_000,
  }),
];
