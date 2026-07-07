import { motion } from "framer-motion";
import { Lightbulb, Headphones, Shirt, Watch, Sparkles, Home, Flame } from "lucide-react";
import { useStore } from "../store/useStore";

const CATEGORIES = [
  { name: "Lighting", icon: Lightbulb, gradient: "from-amber-100 to-orange-200" },
  { name: "Audio", icon: Headphones, gradient: "from-indigo-100 to-purple-200" },
  { name: "Textiles", icon: Shirt, gradient: "from-rose-100 to-pink-200" },
  { name: "Wearables", icon: Watch, gradient: "from-sky-100 to-cyan-200" },
  { name: "Aroma", icon: Flame, gradient: "from-emerald-100 to-teal-200" },
  { name: "Objects", icon: Home, gradient: "from-violet-100 to-fuchsia-200" },
];

export function CategoriesSection() {
  const setCategory = useStore((s) => s.setCategory);
  return (
    <section className="mx-auto max-w-7xl px-6 py-24">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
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
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.06, type: "spring", stiffness: 200, damping: 20 }}
              whileHover={{ y: -8, scale: 1.03 }}
              whileTap={{ scale: 0.97 }}
              onClick={() => {
                setCategory(c.name);
                document.getElementById("shop")?.scrollIntoView({ behavior: "smooth" });
              }}
              className={`group relative overflow-hidden rounded-3xl bg-gradient-to-br ${c.gradient} p-5 text-left shadow-sm ring-1 ring-white/60 transition-shadow hover:shadow-xl`}
            >
              <div className="absolute -right-6 -top-6 size-24 rounded-full bg-white/30 blur-2xl transition-opacity group-hover:opacity-80" />
              <div className="relative grid size-11 place-items-center rounded-2xl bg-white/70 text-slate-800 shadow-inner backdrop-blur-sm">
                <Icon className="size-5" />
              </div>
              <div className="relative mt-4 text-base font-bold text-slate-900">{c.name}</div>
              <div className="relative mt-1 text-[11px] font-medium text-slate-600">Explore →</div>
            </motion.button>
          );
        })}
      </div>
    </section>
  );
}