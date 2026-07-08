import { motion } from "framer-motion";
import { ArrowRight, Flame, Timer, Truck, Tag } from "lucide-react";

function Countdown() {
  return (
    <div className="mt-5 flex gap-2">
      {[
        { v: "02", l: "Days" },
        { v: "14", l: "Hrs" },
        { v: "37", l: "Min" },
        { v: "52", l: "Sec" },
      ].map((t) => (
        <div key={t.l} className="rounded-2xl bg-white/85 px-3 py-2 text-center shadow-sm backdrop-blur">
          <div className="text-lg font-extrabold tracking-tight text-slate-900">{t.v}</div>
          <div className="text-[9px] font-bold uppercase tracking-widest text-slate-500">{t.l}</div>
        </div>
      ))}
    </div>
  );
}

export function PromoBanners() {
  return (
    <section className="mx-auto max-w-7xl px-6 py-20">
      <div className="grid gap-6 lg:grid-cols-3">
        {/* Mega Sale — spans two on lg */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
          className="group relative overflow-hidden rounded-[32px] bg-gradient-to-br from-[#fef3ec] via-[#fde4d3] to-[#fbcfe8] p-10 shadow-sm ring-1 ring-white/60 lg:col-span-2"
        >
          <motion.div
            aria-hidden
            className="absolute -right-24 -top-24 size-80 rounded-full bg-white/40 blur-3xl"
            animate={{ scale: [1, 1.15, 1] }}
            transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
          />
          <motion.div
            aria-hidden
            className="absolute -bottom-16 -left-10 size-56 rounded-full bg-rose-200/60 blur-3xl"
            animate={{ scale: [1, 1.2, 1] }}
            transition={{ duration: 10, repeat: Infinity, ease: "easeInOut", delay: 2 }}
          />
          <div className="relative max-w-md">
            <span className="inline-flex items-center gap-2 rounded-full bg-white/80 px-3 py-1 text-[10px] font-bold uppercase tracking-widest text-rose-600 shadow-sm backdrop-blur">
              <Flame className="size-3" /> Mega Sale
            </span>
            <h3 className="mt-5 text-5xl font-extrabold leading-[1] tracking-tight text-slate-900 sm:text-6xl">
              Up to{" "}
              <span className="bg-gradient-to-r from-rose-500 to-orange-500 bg-clip-text text-transparent">
                70% off
              </span>
              <br /> seasonal picks.
            </h3>
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-slate-600">
              A hand-picked edit of our most-loved essentials — reimagined pricing on
              lighting, textiles, and objects.
            </p>
            <Countdown />
            <motion.button
              whileHover={{ y: -2 }}
              whileTap={{ scale: 0.97 }}
              onClick={() => document.getElementById("shop")?.scrollIntoView({ behavior: "smooth" })}
              className="group/btn mt-7 inline-flex items-center gap-2 rounded-full bg-slate-900 px-6 py-3.5 text-sm font-bold text-white shadow-xl shadow-slate-900/20 transition-colors hover:bg-gradient-to-r hover:from-rose-500 hover:to-orange-500"
            >
              Shop the sale
              <ArrowRight className="size-4 transition-transform group-hover/btn:translate-x-1" />
            </motion.button>
          </div>
        </motion.div>

        {/* Flash Sale */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.7, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
          className="group relative overflow-hidden rounded-[32px] bg-gradient-to-br from-[#e0f2fe] via-[#ede9fe] to-[#fce7f3] p-8 shadow-sm ring-1 ring-white/60"
        >
          <motion.div
            aria-hidden
            className="absolute -right-10 -top-10 size-56 rounded-full bg-white/50 blur-3xl"
            animate={{ y: [0, 20, 0] }}
            transition={{ duration: 9, repeat: Infinity, ease: "easeInOut" }}
          />
          <div className="relative flex h-full flex-col">
            <span className="inline-flex items-center gap-2 self-start rounded-full bg-white/80 px-3 py-1 text-[10px] font-bold uppercase tracking-widest text-brand-primary shadow-sm backdrop-blur">
              <Timer className="size-3" /> Flash · 24h only
            </span>
            <h3 className="mt-5 text-3xl font-extrabold leading-tight tracking-tight text-slate-900">
              Buy one,
              <br /> get one 50% off.
            </h3>
            <p className="mt-3 text-sm text-slate-600">
              Mix any two items across the store. Discount applied at checkout.
            </p>
            <motion.button
              whileHover={{ y: -2 }}
              whileTap={{ scale: 0.97 }}
              onClick={() => document.getElementById("shop")?.scrollIntoView({ behavior: "smooth" })}
              className="mt-auto inline-flex w-fit items-center gap-2 rounded-full bg-white/90 px-5 py-3 text-xs font-bold text-slate-900 shadow-md backdrop-blur transition-colors hover:bg-white"
            >
              Claim deal
              <ArrowRight className="size-3.5" />
            </motion.button>
          </div>
        </motion.div>
      </div>

      {/* Full-width sub row */}
      <div className="mt-6 grid gap-6 md:grid-cols-2">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="relative flex items-center gap-5 overflow-hidden rounded-3xl bg-gradient-to-r from-emerald-50 via-teal-50 to-cyan-50 p-6 ring-1 ring-white/60"
        >
          <div className="grid size-14 shrink-0 place-items-center rounded-2xl bg-white/80 text-emerald-600 shadow-sm">
            <Truck className="size-6" />
          </div>
          <div className="min-w-0">
            <div className="text-lg font-extrabold tracking-tight">Free worldwide shipping</div>
            <div className="text-xs text-slate-600">On every order over $150 — no code required.</div>
          </div>
        </motion.div>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="relative flex items-center gap-5 overflow-hidden rounded-3xl bg-gradient-to-r from-violet-50 via-fuchsia-50 to-rose-50 p-6 ring-1 ring-white/60"
        >
          <div className="grid size-14 shrink-0 place-items-center rounded-2xl bg-white/80 text-fuchsia-600 shadow-sm">
            <Tag className="size-6" />
          </div>
          <div className="min-w-0">
            <div className="text-lg font-extrabold tracking-tight">Members-only exclusive deals</div>
            <div className="text-xs text-slate-600">Sign up to unlock early access & seasonal drops.</div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}