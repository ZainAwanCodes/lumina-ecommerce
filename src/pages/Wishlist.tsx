import { useStore } from "../store/useStore";
import { Footer } from "../components/Footer";
import { Breadcrumbs } from "../components/Breadcrumbs";
import { PageTransition } from "../components/PageTransition";
import { usePageMeta } from "../hooks/usePageMeta";
import { ProductCard } from "../components/ProductCard";
import { Heart, ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import { useOpenProduct } from "../hooks/useProductNavigation";
import type { Product } from "../types/product";

export default function Wishlist() {
  const favorites = useStore((s) => s.favorites);
  const products = useStore((s) => s.products);
  const openProduct = useOpenProduct();

  usePageMeta({
    title: "Wishlist — Lumina",
    description: "Your curated wishlist of modern design pieces.",
  });

  const favProducts = products.filter((p) => favorites.includes(p.id));

  return (
    <PageTransition>
      <Breadcrumbs items={[{ label: "Wishlist" }]} />
      
      <div className="mx-auto max-w-7xl px-6 pb-32">
        <h1 className="mb-8 text-3xl font-extrabold tracking-tight">Wishlist</h1>
        
        {favProducts.length === 0 ? (
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            className="glass mx-auto max-w-md rounded-3xl p-12 text-center"
          >
            <div className="mx-auto mb-6 grid size-16 place-items-center rounded-2xl bg-gradient-to-br from-brand-primary/20 to-brand-secondary/20">
              <Heart className="size-7 text-brand-primary" />
            </div>
            <h3 className="mb-2 text-xl font-bold">Your wishlist is empty</h3>
            <p className="mb-8 text-sm text-slate-500">
              Save pieces you love to inspect them later or add them to your bag.
            </p>
            <Link
              to="/shop"
              className="inline-flex items-center justify-center gap-2 rounded-full bg-gradient-to-r from-brand-primary to-brand-secondary py-3 px-8 font-bold text-white shadow-xl shadow-brand-primary/20"
            >
              Explore Products <ArrowRight className="size-4" />
            </Link>
          </motion.div>
        ) : (
          <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-3">
            <AnimatePresence mode="popLayout">
              {favProducts.map((p, i) => (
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
      </div>
      <Footer />
    </PageTransition>
  );
}
