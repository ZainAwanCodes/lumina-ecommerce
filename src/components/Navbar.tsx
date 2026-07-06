import { motion } from "framer-motion";
import { Search, ShoppingBag, User, Sparkles } from "lucide-react";
import { useStore } from "../store/useStore";

export function Navbar() {
  const search = useStore((s) => s.search);
  const setSearch = useStore((s) => s.setSearch);
  const cartCount = useStore((s) =>
    Object.values(s.cart).reduce((a, b) => a + b, 0),
  );

  return (
    <motion.nav
      initial={{ y: -30, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
      className="fixed left-1/2 top-4 z-50 w-[94%] max-w-6xl -translate-x-1/2 sm:top-6"
    >
      <div className="glass flex items-center justify-between rounded-full px-4 py-2.5 sm:px-6 sm:py-3">
        <div className="flex items-center gap-2">
          <div className="grid size-8 place-items-center rounded-lg bg-gradient-to-br from-brand-primary to-brand-secondary text-white shadow-lg shadow-brand-primary/25">
            <Sparkles className="size-4" strokeWidth={2.5} />
          </div>
          <span className="text-lg font-extrabold tracking-tight">Lumina</span>
        </div>

        <div className="hidden items-center gap-8 text-sm font-medium text-slate-500 md:flex">
          {["Collections", "Arrivals", "Designers", "Journal"].map((l) => (
            <a
              key={l}
              href="#"
              className="relative transition-colors hover:text-brand-primary"
            >
              {l}
            </a>
          ))}
        </div>

        <div className="flex items-center gap-2 sm:gap-3">
          <div className="relative group">
            <Search className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-slate-400" />
            <input
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search"
              className="w-32 rounded-full border border-white/60 bg-white/60 py-1.5 pl-9 pr-3 text-sm outline-none transition-all focus:w-56 focus:border-brand-primary/40 focus:ring-2 focus:ring-brand-primary/20 sm:w-40"
            />
          </div>
          <button className="relative grid size-9 place-items-center rounded-full transition-colors hover:bg-white/60">
            <ShoppingBag className="size-4" />
            {cartCount > 0 && (
              <motion.span
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                className="absolute -top-0.5 -right-0.5 grid size-4 place-items-center rounded-full bg-gradient-to-br from-brand-primary to-brand-secondary text-[9px] font-bold text-white"
              >
                {cartCount}
              </motion.span>
            )}
          </button>
          <button className="hidden size-9 place-items-center rounded-full transition-colors hover:bg-white/60 sm:grid">
            <User className="size-4" />
          </button>
        </div>
      </div>
    </motion.nav>
  );
}