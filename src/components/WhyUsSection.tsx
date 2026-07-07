import { motion } from "framer-motion";
import { Truck, ShieldCheck, Gem, Headphones, RefreshCw } from "lucide-react";

const ITEMS = [
  { icon: Truck, title: "Fast delivery", text: "Carbon-neutral courier in 2–4 days." },
  { icon: ShieldCheck, title: "Secure payment", text: "256-bit encrypted checkout." },
  { icon: Gem, title: "Premium quality", text: "Curated from artisan studios." },
  { icon: Headphones, title: "24/7 support", text: "Real humans, always." },
  { icon: RefreshCw, title: "Easy returns", text: "30-day no-questions returns." },
];

export function WhyUsSection() {
  return (
    <section className="mx-auto max-w-7xl px-6 py-24">
      <motion.h2
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="mb-14 text-center text-4xl font-extrabold tracking-tight sm:text-5xl"
      >
        Why <span className="italic text-brand-primary">Lumina</span>
      </motion.h2>
      <div className="grid grid-cols-2 gap-4 md:grid-cols-5">
        {ITEMS.map((it, i) => {
          const Icon = it.icon;
          return (
            <motion.div
              key={it.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.08, type: "spring", stiffness: 200, damping: 22 }}
              whileHover={{ y: -6 }}
              className="glass group relative overflow-hidden rounded-3xl p-6 text-center"
            >
              <div className="mx-auto mb-4 grid size-12 place-items-center rounded-2xl bg-gradient-to-br from-brand-primary/15 to-brand-secondary/15 text-brand-primary transition-transform duration-500 group-hover:scale-110 group-hover:rotate-6">
                <Icon className="size-5" />
              </div>
              <div className="text-base font-bold">{it.title}</div>
              <div className="mt-1 text-xs text-slate-500">{it.text}</div>
            </motion.div>
          );
        })}
      </div>
    </section>
  );
}