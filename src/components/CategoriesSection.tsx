import { motion } from "framer-motion";
import { Lightbulb, Headphones, Shirt, Watch, Sparkles, Home, Flame, ArrowUpRight } from "lucide-react";
import { useStore } from "../store/useStore";

const CATEGORIES = [
  { name: "Lighting",  icon: Lightbulb,  gradient: "from-amber-100 to-orange-200",  ring: "ring-amber-200/60",  count: 24 },
  { name: "Audio",     icon: Headphones, gradient: "from-indigo-100 to-purple-200", ring: "ring-indigo-200/60", count: 18 },
  { name: "Textiles",  icon: Shirt,      gradient: "from-rose-100 to-pink-200",     ring: "ring-rose-200/60",   count: 32 },
  { name: "Wearables", icon: Watch,      gradient: "from-sky-100 to-cyan-200",      ring: "ring-sky-200/60",    count: 15 },
  { name: "Aroma",     icon: Flame,      gradient: "from-emerald-100 to-teal-200",  ring: "ring-emerald-200/60",count: 12 },
  { name: "Objects",   icon: Home,       gradient: "from-violet-100 to-fuchsia-200",ring: "ring-violet-200/60", count: 27 },
];

export function CategoriesSection() {
  const setCategory = useStore((s) => s.setCategory);
  return (
    <section className="mx-auto max-w-7xl px-6 py-24">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-60px" }}
        transition={{ duration: 0.5 }}
        className="mb-14 text-center"
      >
        <span className="inline-flex items-center gap-2 rounded-full bg-white/70 px-4 py-1.5 text-[11px] font-bold uppercase tracking-widest text-brand-primary shadow-sm backdrop-blur-md">
          <Sparkles className="size-3" /> Categories
        </span>
        <h2 className="mt-4 text-4xl font-extrabold tracking-tight sm:text-5xl">
          Shop by <span className="bg-gradient-to-r from-brand-primary to-brand-secondary bg-clip-text text-transparent">craft</span>
        </h2>
      </motion.div>
      <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-6">
        {CATEGORIES.map((c, i) => {
          const Icon = c.icon;
          return (
            <motion.button
              key={c.name}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-40px" }}
              transition={{ delay: i * 0.04, duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
              whileHover={{ y: -6 }}
              whileTap={{ scale: 0.96 }}
              onClick={() => {
                setCategory(c.name);
                document.getElementById("shop")?.scrollIntoView({ behavior: "smooth" });
              }}
              className={`group relative overflow-hidden rounded-3xl bg-gradient-to-br ${c.gradient} p-5 text-left shadow-sm ring-1 ${c.ring} transition-shadow duration-300 hover:shadow-[0_20px_40px_-15px_rgba(15,23,42,0.25)] [contain:layout_paint]`}
            >
              <div className="pointer-events-none absolute -right-6 -top-6 size-24 rounded-full bg-white/40 blur-2xl transition-transform duration-500 group-hover:scale-125" />
              <div className="pointer-events-none absolute inset-x-0 bottom-0 h-1/2 bg-gradient-to-t from-white/20 to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
              <div className="relative flex items-start justify-between">
                <motion.div
                  whileHover={{ rotate: -8, scale: 1.05 }}
                  transition={{ type: "spring", stiffness: 300, damping: 18 }}
                  className="grid size-12 place-items-center rounded-2xl bg-white/80 text-slate-800 shadow-[inset_0_1px_0_rgba(255,255,255,0.9),0_6px_14px_-6px_rgba(15,23,42,0.25)] backdrop-blur-sm"
                >
                  <Icon className="size-5" />
                </motion.div>
                <span className="rounded-full bg-white/70 px-2 py-0.5 text-[10px] font-bold text-slate-600 backdrop-blur-sm">
                  {c.count}
                </span>
              </div>
              <div className="relative mt-5 text-base font-bold tracking-tight text-slate-900">{c.name}</div>
              <div className="relative mt-1 flex items-center gap-1 text-[11px] font-semibold text-slate-700/80">
                Explore
                <ArrowUpRight className="size-3 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </div>
            </motion.button>
          );
        })}
      </div>
    </section>
  );
}