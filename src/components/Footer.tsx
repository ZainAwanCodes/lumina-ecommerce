import { Sparkles, Twitter, Instagram, Github, Dribbble } from "lucide-react";
import { motion } from "framer-motion";

export function Footer() {
  return (
    <footer className="relative overflow-hidden px-6 pt-24 pb-10">
      <div className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-brand-primary/30 to-transparent" />
      <div className="pointer-events-none absolute -left-24 top-10 size-72 rounded-full bg-brand-primary/10 blur-3xl" />
      <div className="pointer-events-none absolute -right-24 top-20 size-72 rounded-full bg-brand-secondary/10 blur-3xl" />

      <div className="relative mx-auto max-w-7xl">
        <div className="grid grid-cols-2 gap-10 pb-16 md:grid-cols-4">
          <div className="col-span-2">
            <div className="mb-4 flex items-center gap-2">
              <div className="grid size-8 place-items-center rounded-lg bg-gradient-to-br from-brand-primary to-brand-secondary text-white">
                <Sparkles className="size-4" strokeWidth={2.5} />
              </div>
              <span className="text-xl font-extrabold tracking-tight">Lumina</span>
            </div>
            <p className="max-w-sm text-sm leading-relaxed text-slate-500">
              Design-led objects for the modern home. We believe in pieces that grow more
              beautiful with age.
            </p>
            <div className="mt-6 flex gap-2">
              {[Twitter, Instagram, Dribbble, Github].map((Icon, i) => (
                <motion.a
                  key={i}
                  href="#"
                  whileHover={{ y: -3, scale: 1.1 }}
                  whileTap={{ scale: 0.9 }}
                  className="grid size-9 place-items-center rounded-full border border-slate-200 bg-white/70 text-slate-500 shadow-sm transition-colors hover:border-brand-primary/50 hover:text-brand-primary"
                >
                  <Icon className="size-4" />
                </motion.a>
              ))}
            </div>
          </div>
          {[
            { title: "Shop", links: ["Latest", "Archive", "Curated Sets", "Gift Cards"] },
            { title: "Studio", links: ["Philosophy", "Craftsmanship", "Journal", "Contact"] },
          ].map((col) => (
            <div key={col.title}>
              <h4 className="mb-4 text-xs font-bold uppercase tracking-widest text-slate-400">
                {col.title}
              </h4>
              <ul className="space-y-3 text-sm text-slate-600">
                {col.links.map((l) => (
                  <li key={l}>
                    <a
                      href="#"
                      className="relative inline-block transition-colors hover:text-brand-primary after:absolute after:-bottom-0.5 after:left-0 after:h-px after:w-0 after:bg-brand-primary after:transition-all hover:after:w-full"
                    >
                      {l}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
        <div className="border-t border-slate-200/60 pt-8">
          <div className="mb-6 flex flex-wrap items-center justify-between gap-4">
            <div className="flex flex-wrap items-center gap-2 text-[10px] font-bold uppercase tracking-[0.2em] text-slate-500">
              {["SSL Secured", "GDPR", "Carbon Neutral", "2yr Warranty"].map((b) => (
                <span
                  key={b}
                  className="rounded-full border border-slate-200 bg-white/70 px-3 py-1.5 backdrop-blur-sm"
                >
                  {b}
                </span>
              ))}
            </div>
            <div className="flex flex-wrap items-center gap-2">
              {["VISA", "MC", "AMEX", "PAYPAL", "APPLE", "GPAY"].map((p) => (
                <span
                  key={p}
                  className="rounded-lg border border-slate-200 bg-white/90 px-2.5 py-1 text-[10px] font-black tracking-wider text-slate-600"
                >
                  {p}
                </span>
              ))}
            </div>
          </div>
          <div className="flex flex-col items-center justify-between gap-3 border-t border-slate-200/60 pt-6 text-xs text-slate-400 md:flex-row">
            <p>© {new Date().getFullYear()} Lumina Studio. Crafted with care.</p>
            <p className="uppercase tracking-widest">Designed in Copenhagen</p>
          </div>
        </div>
      </div>
    </footer>
  );
}