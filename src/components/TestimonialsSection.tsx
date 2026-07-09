import { motion } from "framer-motion";
import { Quote, Star } from "lucide-react";

const TESTIMONIALS = [
  {
    name: "Amelia Chen",
    role: "Interior Designer, NYC",
    avatar: "https://i.pravatar.cc/120?img=47",
    rating: 5,
    text: "Every piece feels intentional. Lumina has completely changed the way I source lighting for clients.",
  },
  {
    name: "Marcus Bell",
    role: "Architect, Copenhagen",
    avatar: "https://i.pravatar.cc/120?img=12",
    rating: 5,
    text: "The quality is uncompromising. It's rare to find a store this thoughtful about materials and finish.",
  },
  {
    name: "Sofia Ricci",
    role: "Founder, Milan Studio",
    avatar: "https://i.pravatar.cc/120?img=32",
    rating: 5,
    text: "Fast, elegant, and beautifully packaged. Lumina is the standard I now measure other stores against.",
  },
];

export function TestimonialsSection() {
  return (
    <section className="mx-auto max-w-7xl px-6 py-24">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="mb-14 text-center"
      >
        <span className="rounded-full bg-white/70 px-4 py-1.5 text-[11px] font-bold uppercase tracking-widest text-brand-primary backdrop-blur-md">
          Loved by
        </span>
        <h2 className="mt-4 text-4xl font-extrabold tracking-tight sm:text-5xl">
          Kind words from clients
        </h2>
      </motion.div>
      <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
        {TESTIMONIALS.map((t, i) => (
          <motion.div
            key={t.name}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.1, duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
            whileHover={{ y: -6 }}
            className="glass relative overflow-hidden rounded-3xl p-7"
          >
            <Quote className="absolute -right-2 -top-2 size-20 text-brand-primary/10" />
            <div className="flex gap-1">
              {Array.from({ length: t.rating }).map((_, k) => (
                <Star key={k} className="size-4 fill-amber-400 text-amber-400" />
              ))}
            </div>
            <p className="mt-4 text-sm leading-relaxed text-slate-600">"{t.text}"</p>
            <div className="mt-6 flex items-center gap-3">
              <img
                src={t.avatar}
                alt={t.name}
                loading="lazy"
                decoding="async"
                className="size-11 rounded-full object-cover ring-2 ring-white shadow-sm"
              />
              <div>
                <div className="text-sm font-bold">{t.name}</div>
                <div className="text-xs text-slate-500">{t.role}</div>
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}