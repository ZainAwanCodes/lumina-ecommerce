import { motion, useMotionValue } from "framer-motion";
import { ArrowUpRight, Sparkles } from "lucide-react";
import { useStore } from "../store/useStore";
import { useRef } from "react";

export function FeaturedSection() {
  const products = useStore((s) => s.products);
  const featured = products.slice(0, 3);

  return (
    <section className="relative mx-auto max-w-7xl px-6 py-24">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="mb-14 flex flex-col items-start justify-between gap-4 md:flex-row md:items-end"
      >
        <div>
          <span className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-brand-primary/10 to-brand-secondary/10 px-4 py-1.5 text-[11px] font-bold uppercase tracking-widest text-brand-primary">
            <Sparkles className="size-3" /> Featured
          </span>
          <h2 className="mt-4 text-4xl font-extrabold tracking-tight sm:text-5xl">
            Editor&apos;s <span className="italic text-brand-primary">picks</span>
          </h2>
        </div>
        <p className="max-w-md text-slate-500">
          A hand-selected trio of pieces defining this season&apos;s quiet luxury.
        </p>
      </motion.div>
      <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
        {featured.map((p, i) => (
          <FeaturedCard
            key={p.id}
            index={i}
            name={p.name}
            image={p.image}
            price={p.price}
            brand={p.brand}
            highlight={i === 1}
          />
        ))}
      </div>
    </section>
  );
}

function FeaturedCard({
  index,
  name,
  image,
  price,
  brand,
  highlight,
}: {
  index: number;
  name: string;
  image: string;
  price: number;
  brand: string;
  highlight: boolean;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const gx = useMotionValue(50);
  const gy = useMotionValue(50);

  const handleMove = (e: React.MouseEvent) => {
    const r = ref.current!.getBoundingClientRect();
    gx.set(((e.clientX - r.left) / r.width) * 100);
    gy.set(((e.clientY - r.top) / r.height) * 100);
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ delay: index * 0.1, duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
      whileHover={{ y: -8 }}
      ref={ref}
      onMouseMove={handleMove}
      className={`group relative flex h-[520px] flex-col justify-between overflow-hidden rounded-[32px] p-7 shadow-lg ring-1 ring-white/60 ${
        highlight
          ? "bg-gradient-to-br from-indigo-100 via-violet-100 to-pink-100 md:h-[560px] md:-translate-y-4"
          : "bg-gradient-to-br from-sky-50 via-white to-rose-50"
      }`}
    >
      {/* spotlight */}
      <motion.div
        className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-500 group-hover:opacity-100"
        style={{
          background:
            "radial-gradient(400px circle at var(--x) var(--y), rgba(255,255,255,0.6), transparent 40%)",
        }}
      />
      <div
        className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-500 group-hover:opacity-100"
        style={{
          background: `radial-gradient(500px circle at var(--mx,50%) var(--my,50%), rgba(255,255,255,0.55), transparent 45%)`,
        }}
      />

      <div className="relative flex items-start justify-between">
        <span className="rounded-full bg-white/80 px-3 py-1 text-[10px] font-bold uppercase tracking-widest text-slate-600 backdrop-blur-sm">
          {brand}
        </span>
        <motion.div
          initial={{ opacity: 0, scale: 0.6 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.4 + index * 0.1, type: "spring", stiffness: 250 }}
          className="rounded-full bg-gradient-to-r from-brand-primary to-brand-secondary px-3 py-1 text-[10px] font-bold text-white shadow-lg"
        >
          FEATURED
        </motion.div>
      </div>

      <motion.div
        animate={{ y: [0, -10, 0] }}
        transition={{ duration: 6, repeat: Infinity, ease: "easeInOut", delay: index * 0.4 }}
        className="relative mx-auto my-6 aspect-square w-full max-w-[280px] overflow-hidden rounded-3xl shadow-2xl shadow-slate-900/10"
      >
        <motion.img
          src={image}
          alt={name}
          className="h-full w-full object-cover"
          whileHover={{ scale: 1.1 }}
          transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
        />
      </motion.div>

      <div className="relative">
        <h3 className="text-2xl font-extrabold tracking-tight">{name}</h3>
        <div className="mt-3 flex items-center justify-between">
          <span className="text-xl font-bold text-slate-900">${price}</span>
          <motion.button
            whileHover={{ scale: 1.08, rotate: 4 }}
            whileTap={{ scale: 0.92 }}
            className="grid size-11 place-items-center rounded-full bg-slate-900 text-white shadow-lg"
          >
            <ArrowUpRight className="size-4" />
          </motion.button>
        </div>
      </div>
    </motion.div>
  );
}