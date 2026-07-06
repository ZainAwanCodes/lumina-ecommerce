import { AnimatePresence, motion } from "framer-motion";
import { X, Star, ShoppingBag, Heart, Truck, ShieldCheck } from "lucide-react";
import type { Product } from "../types/product";
import { useStore } from "../store/useStore";
import { toast } from "sonner";
import { useEffect } from "react";

interface Props {
  product: Product | null;
  onClose: () => void;
}

export function ProductModal({ product, onClose }: Props) {
  const addToCart = useStore((s) => s.addToCart);
  const favorites = useStore((s) => s.favorites);
  const toggleFavorite = useStore((s) => s.toggleFavorite);

  useEffect(() => {
    if (!product) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    document.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [product, onClose]);

  const isFav = product ? favorites.includes(product.id) : false;

  return (
    <AnimatePresence>
      {product && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-[100] flex items-center justify-center p-4 sm:p-8"
          onClick={onClose}
        >
          <motion.div
            initial={{ backdropFilter: "blur(0px)" }}
            animate={{ backdropFilter: "blur(14px)" }}
            exit={{ backdropFilter: "blur(0px)" }}
            className="absolute inset-0 bg-slate-900/30"
          />
          <motion.div
            initial={{ opacity: 0, scale: 0.94, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.94, y: 20 }}
            transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="glass-strong relative z-10 grid max-h-[92vh] w-full max-w-5xl grid-cols-1 gap-8 overflow-y-auto rounded-[32px] p-6 md:grid-cols-2 md:p-8"
          >
            <button
              onClick={onClose}
              aria-label="Close"
              className="absolute right-4 top-4 z-10 grid size-10 place-items-center rounded-full bg-white/80 shadow-md transition-transform hover:scale-110 hover:rotate-90"
            >
              <X className="size-4" />
            </button>

            <motion.div
              layoutId={`img-${product.id}`}
              className="relative aspect-square overflow-hidden rounded-3xl bg-slate-100 md:aspect-auto"
            >
              <img src={product.image} alt={product.name} className="h-full w-full object-cover" />
              {product.discount ? (
                <span className="absolute left-4 top-4 rounded-full bg-gradient-to-r from-brand-primary to-brand-secondary px-3 py-1 text-xs font-bold text-white shadow-lg">
                  −{product.discount}% OFF
                </span>
              ) : null}
            </motion.div>

            <div className="flex flex-col">
              <span className="text-[11px] font-bold uppercase tracking-widest text-brand-primary">
                {product.category} · {product.brand}
              </span>
              <h2 className="mt-2 text-4xl font-extrabold tracking-tight">{product.name}</h2>

              <div className="mt-3 flex items-center gap-4">
                <div className="flex items-center gap-1">
                  {Array.from({ length: 5 }).map((_, i) => (
                    <Star
                      key={i}
                      className={`size-4 ${
                        i < Math.round(product.rating)
                          ? "fill-amber-400 text-amber-400"
                          : "text-slate-300"
                      }`}
                    />
                  ))}
                  <span className="ml-1 text-sm font-semibold text-slate-500">
                    {product.rating.toFixed(1)}
                  </span>
                </div>
                <span
                  className={`rounded-full px-2.5 py-0.5 text-xs font-semibold ${
                    product.stock > 0
                      ? "bg-emerald-50 text-emerald-700"
                      : "bg-rose-50 text-rose-600"
                  }`}
                >
                  {product.stock > 0 ? `${product.stock} in stock` : "Sold out"}
                </span>
              </div>

              <p className="mt-6 text-base leading-relaxed text-slate-600">{product.description}</p>

              <div className="mt-6 grid grid-cols-2 gap-3 text-xs">
                {[
                  { icon: Truck, label: "Free shipping over $150" },
                  { icon: ShieldCheck, label: "5-year quality warranty" },
                ].map(({ icon: Icon, label }) => (
                  <div
                    key={label}
                    className="flex items-center gap-2 rounded-2xl border border-slate-200/70 bg-white/50 px-3 py-2.5 text-slate-600"
                  >
                    <Icon className="size-4 text-brand-primary" />
                    {label}
                  </div>
                ))}
              </div>

              <div className="mt-auto pt-8">
                <div className="mb-4 flex items-baseline gap-3">
                  <span className="text-4xl font-extrabold">${product.price}</span>
                  {product.discount ? (
                    <span className="text-lg text-slate-400 line-through">
                      ${Math.round(product.price / (1 - product.discount / 100))}
                    </span>
                  ) : null}
                </div>
                <div className="flex gap-3">
                  <motion.button
                    whileHover={{ y: -2 }}
                    whileTap={{ scale: 0.97 }}
                    onClick={() => {
                      addToCart(product.id);
                      toast.success(`${product.name} added to cart`);
                    }}
                    className="flex flex-1 items-center justify-center gap-2 rounded-full bg-gradient-to-r from-brand-primary to-brand-secondary py-4 font-bold text-white shadow-xl shadow-brand-primary/25"
                  >
                    <ShoppingBag className="size-4" /> Add to Cart
                  </motion.button>
                  <motion.button
                    whileTap={{ scale: 0.9 }}
                    onClick={() => toggleFavorite(product.id)}
                    className="grid size-14 place-items-center rounded-full border border-slate-200 bg-white/80"
                  >
                    <Heart
                      className={`size-5 ${isFav ? "fill-brand-secondary text-brand-secondary" : "text-slate-500"}`}
                    />
                  </motion.button>
                </div>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}