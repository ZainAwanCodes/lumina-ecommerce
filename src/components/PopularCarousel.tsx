import { motion } from "framer-motion";
import { ChevronLeft, ChevronRight, Flame, Star } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { useStore } from "../store/useStore";

export function PopularCarousel() {
  const products = useStore((s) => s.products);
  const scrollerRef = useRef<HTMLDivElement>(null);
  const [paused, setPaused] = useState(false);

  const scrollBy = (dir: 1 | -1) => {
    const el = scrollerRef.current;
    if (!el) return;
    el.scrollBy({ left: dir * el.clientWidth * 0.7, behavior: "smooth" });
  };

  useEffect(() => {
    if (paused) return;
    const el = scrollerRef.current;
    if (!el) return;
    // Only auto-scroll when in viewport and tab visible
    let visible = false;
    const io = new IntersectionObserver(([e]) => (visible = e.isIntersecting), { threshold: 0.1 });
    io.observe(el);
    const id = setInterval(() => {
      if (!visible || document.hidden) return;
      const nearEnd = el.scrollLeft + el.clientWidth >= el.scrollWidth - 8;
      if (nearEnd) el.scrollTo({ left: 0, behavior: "smooth" });
      else el.scrollBy({ left: 300, behavior: "smooth" });
    }, 3000);
    return () => {
      clearInterval(id);
      io.disconnect();
    };
  }, [paused]);

  return (
    <section className="relative py-24">
      <div className="mx-auto mb-10 flex max-w-7xl items-end justify-between px-6">
        <div>
          <span className="inline-flex items-center gap-2 rounded-full bg-rose-100 px-4 py-1.5 text-[11px] font-bold uppercase tracking-widest text-rose-600">
            <Flame className="size-3" /> Trending
          </span>
          <h2 className="mt-4 text-4xl font-extrabold tracking-tight sm:text-5xl">
            Popular this week
          </h2>
        </div>
        <div className="flex gap-2">
          <button
            aria-label="Previous"
            onClick={() => scrollBy(-1)}
            className="grid size-11 place-items-center rounded-full border border-slate-200 bg-white/80 shadow-sm transition-all hover:-translate-y-0.5 hover:border-brand-primary/40 hover:text-brand-primary"
          >
            <ChevronLeft className="size-4" />
          </button>
          <button
            aria-label="Next"
            onClick={() => scrollBy(1)}
            className="grid size-11 place-items-center rounded-full border border-slate-200 bg-white/80 shadow-sm transition-all hover:-translate-y-0.5 hover:border-brand-primary/40 hover:text-brand-primary"
          >
            <ChevronRight className="size-4" />
          </button>
        </div>
      </div>

      <div
        ref={scrollerRef}
        onMouseEnter={() => setPaused(true)}
        onMouseLeave={() => setPaused(false)}
        onTouchStart={() => setPaused(true)}
        onTouchEnd={() => setPaused(false)}
        className="no-scrollbar flex cursor-grab snap-x snap-mandatory gap-5 overflow-x-auto scroll-smooth px-6 pb-4 active:cursor-grabbing"
      >
        {products.map((p, i) => (
          <motion.div
            key={`${p.id}-${i}`}
            whileHover={{ y: -4 }}
            className="glass relative w-[280px] flex-shrink-0 snap-start overflow-hidden rounded-3xl p-3 shadow-md"
          >
            <div className="relative aspect-[4/5] w-full overflow-hidden rounded-2xl bg-slate-100">
              <motion.img
                src={p.image}
                alt={p.name}
                loading="lazy"
                decoding="async"
                className="h-full w-full object-cover"
                whileHover={{ scale: 1.06 }}
                transition={{ duration: 0.5 }}
              />
              <span className="absolute left-2 top-2 rounded-full bg-white/85 px-2 py-0.5 text-[10px] font-bold text-slate-700 backdrop-blur-sm">
                {p.category}
              </span>
            </div>
            <div className="flex items-start justify-between px-2 pt-3 pb-1">
              <div>
                <div className="text-sm font-bold">{p.name}</div>
                <div className="mt-0.5 flex items-center gap-1 text-[11px] text-slate-500">
                  <Star className="size-3 fill-amber-400 text-amber-400" />
                  {p.rating.toFixed(1)}
                </div>
              </div>
              <div className="text-sm font-bold">${p.price}</div>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}