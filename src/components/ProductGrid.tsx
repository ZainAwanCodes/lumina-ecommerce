import { AnimatePresence, motion } from "framer-motion";
import { useMemo } from "react";
import { useStore } from "../store/useStore";
import { ProductCard } from "./ProductCard";
import { useOpenProduct } from "../hooks/useProductNavigation";
import { PackageSearch } from "lucide-react";
import { useLocation } from "react-router-dom";

export function ProductGrid() {
  const { products, category, search, sort } = useStore();
  const openProduct = useOpenProduct();
  const location = useLocation();

  // Parse price range from URL
  const queryParams = new URLSearchParams(location.search);
  const minPrice = queryParams.get("min") ? Number(queryParams.get("min")) : null;
  const maxPrice = queryParams.get("max") ? Number(queryParams.get("max")) : null;

  const filtered = useMemo(() => {
    let list = products;
    if (category !== "All") list = list.filter((p) => p.category === category);
    
    if (search.trim()) {
      const q = search.toLowerCase();
      list = list.filter(
        (p) =>
          p.name.toLowerCase().includes(q) ||
          p.brand.toLowerCase().includes(q) ||
          p.category.toLowerCase().includes(q),
      );
    }

    if (minPrice !== null && !isNaN(minPrice)) {
      list = list.filter((p) => p.price >= minPrice);
    }

    if (maxPrice !== null && !isNaN(maxPrice)) {
      list = list.filter((p) => p.price <= maxPrice);
    }

    const sorted = [...list];
    switch (sort) {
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
  }, [products, category, search, sort, minPrice, maxPrice]);

  return (
    <section id="shop" className="mx-auto max-w-7xl px-6 pb-32">
      {filtered.length === 0 ? (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="glass mx-auto max-w-md rounded-3xl p-12 text-center"
        >
          <div className="mx-auto mb-6 grid size-16 place-items-center rounded-2xl bg-gradient-to-br from-brand-primary/20 to-brand-secondary/20">
            <PackageSearch className="size-7 text-brand-primary" />
          </div>
          <h3 className="mb-2 text-xl font-bold">No pieces found</h3>
          <p className="text-sm text-slate-500">
            Try clearing your search or picking a different category.
          </p>
        </motion.div>
      ) : (
        <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-3">
          <AnimatePresence mode="popLayout">
            {filtered.map((p, i) => (
              <motion.div
                key={p.id}
                layout
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.4 }}
              >
                <ProductCard product={p} onOpen={() => openProduct(p)} index={i} />
              </motion.div>
            ))}
          </AnimatePresence>
        </div>
      )}
    </section>
  );
}