import { motion, useMotionValue, useTransform, useSpring } from "framer-motion";
import { Heart, Star, ShoppingBag, Plus } from "lucide-react";
import { useRef, useState } from "react";
import type { Product } from "../types/product";
import { useStore } from "../store/useStore";
import { toast } from "sonner";

interface Props {
  product: Product;
  onOpen: () => void;
  index: number;
}

export function ProductCard({ product, onOpen, index }: Props) {
  const ref = useRef<HTMLDivElement>(null);
  const [glow, setGlow] = useState({ x: 50, y: 50 });
  const favorites = useStore((s) => s.favorites);
  const toggleFavorite = useStore((s) => s.toggleFavorite);
  const addToCart = useStore((s) => s.addToCart);
  const isFav = favorites.includes(product.id);

  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const rotX = useSpring(useTransform(my, [-0.5, 0.5], [8, -8]), { stiffness: 200, damping: 20 });
  const rotY = useSpring(useTransform(mx, [-0.5, 0.5], [-8, 8]), { stiffness: 200, damping: 20 });

  const handleMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = ref.current!.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width;
    const y = (e.clientY - rect.top) / rect.height;
    mx.set(x - 0.5);
    my.set(y - 0.5);
    setGlow({ x: x * 100, y: y * 100 });
  };

  const handleLeave = () => {
    mx.set(0);
    my.set(0);
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: 0.7, delay: index * 0.06, ease: [0.16, 1, 0.3, 1] }}
      className="group relative"
      style={{ perspective: 1200 }}
    >
      {/* Animated gradient halo */}
      <div className="pointer-events-none absolute -inset-2 rounded-[36px] bg-gradient-to-br from-brand-primary/25 via-brand-lavender/20 to-brand-secondary/25 opacity-0 blur-2xl transition-opacity duration-500 group-hover:opacity-100" />

      <motion.div
        ref={ref}
        onMouseMove={handleMove}
        onMouseLeave={handleLeave}
        style={{ rotateX: rotX, rotateY: rotY, transformStyle: "preserve-3d" }}
        className="glass relative overflow-hidden rounded-[28px] p-4 transition-shadow duration-500 group-hover:shadow-[0_30px_60px_-15px_rgba(99,102,241,0.25)]"
      >
        {/* Mouse-follow inner glow */}
        <div
          className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-300 group-hover:opacity-100"
          style={{
            background: `radial-gradient(400px circle at ${glow.x}% ${glow.y}%, rgba(99,102,241,0.15), transparent 40%)`,
          }}
        />

        {/* Image */}
        <button
          onClick={onOpen}
          className="relative block w-full overflow-hidden rounded-[20px] bg-slate-100"
          style={{ transform: "translateZ(30px)" }}
        >
          <div className="relative aspect-[4/5] w-full">
            <motion.img
              src={product.image}
              alt={product.name}
              loading="lazy"
              className="h-full w-full object-cover"
              whileHover={{ scale: 1.08 }}
              transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
            />
            {product.discount ? (
              <motion.span
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                className="absolute left-3 top-3 rounded-full bg-gradient-to-r from-brand-primary to-brand-secondary px-3 py-1 text-[10px] font-bold text-white shadow-lg"
              >
                −{product.discount}%
              </motion.span>
            ) : null}
            <div className="absolute inset-0 bg-gradient-to-t from-slate-900/25 via-transparent to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100" />
          </div>

          {/* Fav */}
          <motion.span
            role="button"
            aria-label="Favorite"
            onClick={(e) => {
              e.stopPropagation();
              toggleFavorite(product.id);
              toast(isFav ? "Removed from favorites" : "Added to favorites");
            }}
            whileTap={{ scale: 0.8 }}
            whileHover={{ scale: 1.1 }}
            className="absolute right-3 top-3 grid size-10 place-items-center rounded-full bg-white/85 backdrop-blur-md shadow-md"
          >
            <Heart
              className={`size-4 transition-colors ${isFav ? "fill-brand-secondary text-brand-secondary" : "text-slate-500"}`}
            />
          </motion.span>
        </button>

        {/* Body */}
        <div className="relative px-2 pt-5 pb-2" style={{ transform: "translateZ(20px)" }}>
          <div className="mb-2 flex items-start justify-between gap-3">
            <div>
              <span className="text-[10px] font-bold uppercase tracking-widest text-brand-primary">
                {product.category}
              </span>
              <h3 className="mt-1 text-lg font-bold tracking-tight">{product.name}</h3>
            </div>
            <div className="text-right">
              <div className="text-lg font-bold">${product.price}</div>
              <div className="mt-0.5 flex items-center justify-end gap-1 text-xs text-slate-500">
                <Star className="size-3 fill-amber-400 text-amber-400" />
                {product.rating.toFixed(1)}
              </div>
            </div>
          </div>
          <p className="mb-4 line-clamp-1 text-sm text-slate-500">{product.description}</p>

          <div className="flex items-center gap-2">
            <motion.button
              onClick={() => {
                addToCart(product.id);
                toast.success(`${product.name} added to cart`);
              }}
              whileTap={{ scale: 0.96 }}
              className="group/btn relative flex flex-1 items-center justify-center gap-2 overflow-hidden rounded-2xl bg-slate-50 py-3 text-sm font-bold text-slate-800 transition-all hover:text-white"
            >
              <span className="absolute inset-0 translate-y-full bg-gradient-to-r from-brand-primary to-brand-secondary transition-transform duration-500 group-hover/btn:translate-y-0" />
              <ShoppingBag className="relative size-4" />
              <span className="relative">Add to Cart</span>
            </motion.button>
            <motion.button
              whileTap={{ scale: 0.9 }}
              whileHover={{ rotate: 90 }}
              onClick={onOpen}
              className="grid size-11 place-items-center rounded-2xl border border-slate-200 text-slate-500 transition-colors hover:border-brand-primary hover:text-brand-primary"
            >
              <Plus className="size-4" />
            </motion.button>
          </div>

          <div className="mt-3 flex items-center justify-between text-[11px] text-slate-400">
            <span>{product.brand}</span>
            <span className={product.stock > 0 ? "text-emerald-600" : "text-rose-500"}>
              {product.stock > 0 ? `${product.stock} in stock` : "Sold out"}
            </span>
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
}