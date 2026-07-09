import { AnimatePresence, motion } from "framer-motion";
import { Heart, Menu, Search, ShoppingBag, Sparkles, User, X } from "lucide-react";
import { useEffect, useState } from "react";
import { useStore } from "../store/useStore";

const LINKS = [
  { label: "Home", target: "home" },
  { label: "Categories", target: "categories" },
  { label: "Featured", target: "featured" },
  { label: "Shop", target: "shop" },
  { label: "Deals", target: "deals" },
  { label: "Reviews", target: "testimonials" },
  { label: "Contact", target: "contact" },
];

function scrollToId(id: string) {
  const el = document.getElementById(id);
  if (!el) return;
  const y = el.getBoundingClientRect().top + window.scrollY - 90;
  window.scrollTo({ top: y, behavior: "smooth" });
}

export function Navbar() {
  const search = useStore((s) => s.search);
  const setSearch = useStore((s) => s.setSearch);
  const cartCount = useStore((s) =>
    Object.values(s.cart).reduce((a, b) => a + b, 0),
  );
  const favCount = useStore((s) => s.favorites.length);
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [active, setActive] = useState<string>("");

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 30);
      let current = "";
      for (const l of LINKS) {
        const el = document.getElementById(l.target);
        if (!el) continue;
        const top = el.getBoundingClientRect().top;
        if (top < 160) current = l.target;
      }
      setActive(current);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setMenuOpen(false);
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, []);

  useEffect(() => {
    document.body.style.overflow = menuOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [menuOpen]);

  const handleLink = (id: string) => {
    setMenuOpen(false);
    setTimeout(() => scrollToId(id), 80);
  };

  return (
    <>
      <motion.nav
        initial={{ y: -30, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
        className={`fixed left-1/2 z-50 w-[94%] max-w-6xl -translate-x-1/2 transition-all duration-500 ${
          scrolled ? "top-2 sm:top-3" : "top-4 sm:top-6"
        }`}
      >
        <div
          className={`glass flex items-center justify-between rounded-full transition-all duration-500 ${
            scrolled ? "px-3 py-2 sm:px-5 sm:py-2 shadow-lg shadow-slate-900/5" : "px-4 py-2.5 sm:px-6 sm:py-3"
          }`}
        >
          <button
            onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
            className="flex items-center gap-2"
          >
            <div className="grid size-8 place-items-center rounded-lg bg-gradient-to-br from-brand-primary to-brand-secondary text-white shadow-lg shadow-brand-primary/25">
              <Sparkles className="size-4" strokeWidth={2.5} />
            </div>
            <span className="text-lg font-extrabold tracking-tight">Lumina</span>
          </button>

          <div className="hidden items-center gap-7 text-sm font-medium md:flex">
            {LINKS.map((l) => {
              const isActive = active === l.target;
              return (
                <button
                  key={l.label}
                  onClick={() => handleLink(l.target)}
                  className={`relative py-1 transition-colors ${
                    isActive ? "text-slate-900" : "text-slate-500 hover:text-slate-900"
                  }`}
                >
                  {l.label}
                  {isActive && (
                    <motion.span
                      layoutId="nav-active"
                      className="absolute -bottom-0.5 left-0 right-0 h-0.5 rounded-full bg-gradient-to-r from-brand-primary to-brand-secondary"
                      transition={{ type: "spring", stiffness: 400, damping: 32 }}
                    />
                  )}
                </button>
              );
            })}
          </div>

          <div className="flex items-center gap-1.5 sm:gap-2">
            <div className="relative hidden sm:block">
              <Search className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-slate-400" />
              <input
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search"
                aria-label="Search products"
                className="w-36 rounded-full border border-white/60 bg-white/70 py-1.5 pl-9 pr-3 text-sm outline-none transition-all focus:w-56 focus:border-brand-primary/40 focus:ring-2 focus:ring-brand-primary/20"
              />
            </div>
            <IconButton aria-label="Wishlist" badge={favCount}>
              <Heart className="size-4" />
            </IconButton>
            <IconButton aria-label="Cart" badge={cartCount}>
              <ShoppingBag className="size-4" />
            </IconButton>
            <button
              aria-label="Account"
              className="hidden size-9 place-items-center rounded-full transition-colors hover:bg-white/70 sm:grid"
            >
              <User className="size-4" />
            </button>
            <button
              aria-label="Open menu"
              onClick={() => setMenuOpen(true)}
              className="grid size-9 place-items-center rounded-full transition-colors hover:bg-white/70 md:hidden"
            >
              <Menu className="size-4" />
            </button>
          </div>
        </div>
      </motion.nav>

      {/* Mobile drawer */}
      <AnimatePresence>
        {menuOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setMenuOpen(false)}
              className="fixed inset-0 z-[60] bg-slate-900/30 backdrop-blur-md md:hidden"
            />
            <motion.aside
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ type: "spring", stiffness: 260, damping: 30 }}
              className="fixed right-0 top-0 z-[70] flex h-full w-[82%] max-w-sm flex-col bg-white/95 p-6 shadow-2xl backdrop-blur-xl md:hidden"
            >
              <div className="mb-8 flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <div className="grid size-8 place-items-center rounded-lg bg-gradient-to-br from-brand-primary to-brand-secondary text-white">
                    <Sparkles className="size-4" strokeWidth={2.5} />
                  </div>
                  <span className="text-lg font-extrabold tracking-tight">Lumina</span>
                </div>
                <button
                  aria-label="Close menu"
                  onClick={() => setMenuOpen(false)}
                  className="grid size-9 place-items-center rounded-full bg-slate-100 hover:bg-slate-200"
                >
                  <X className="size-4" />
                </button>
              </div>

              <div className="relative mb-6">
                <Search className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-slate-400" />
                <input
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  placeholder="Search products"
                  className="w-full rounded-full border border-slate-200 bg-white py-2.5 pl-10 pr-4 text-sm outline-none focus:border-brand-primary/40 focus:ring-2 focus:ring-brand-primary/20"
                />
              </div>

              <nav className="flex flex-col gap-1">
                {LINKS.map((l, i) => (
                  <motion.button
                    key={l.label}
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.05 * i }}
                    onClick={() => handleLink(l.target)}
                    className="flex items-center justify-between rounded-2xl px-4 py-3.5 text-base font-semibold text-slate-800 transition-colors hover:bg-slate-100"
                  >
                    {l.label}
                    <span className="text-slate-400">→</span>
                  </motion.button>
                ))}
              </nav>

              <div className="mt-auto grid grid-cols-3 gap-2 border-t border-slate-100 pt-6">
                <DrawerAction icon={<Heart className="size-4" />} label="Wishlist" badge={favCount} />
                <DrawerAction icon={<ShoppingBag className="size-4" />} label="Cart" badge={cartCount} />
                <DrawerAction icon={<User className="size-4" />} label="Account" />
              </div>
            </motion.aside>
          </>
        )}
      </AnimatePresence>
    </>
  );
}

function IconButton({
  children,
  badge,
  ...rest
}: { children: React.ReactNode; badge?: number } & React.ButtonHTMLAttributes<HTMLButtonElement>) {
  return (
    <button
      {...rest}
      className="relative grid size-9 place-items-center rounded-full transition-colors hover:bg-white/70"
    >
      {children}
      {badge && badge > 0 ? (
        <motion.span
          key={badge}
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ type: "spring", stiffness: 500, damping: 18 }}
          className="absolute -right-0.5 -top-0.5 grid min-w-[16px] place-items-center rounded-full bg-gradient-to-br from-brand-primary to-brand-secondary px-1 text-[9px] font-bold text-white"
        >
          {badge}
        </motion.span>
      ) : null}
    </button>
  );
}

function DrawerAction({ icon, label, badge }: { icon: React.ReactNode; label: string; badge?: number }) {
  return (
    <button className="relative flex flex-col items-center gap-1.5 rounded-2xl bg-slate-50 py-3 text-[11px] font-semibold text-slate-700 hover:bg-slate-100">
      <span className="relative">
        {icon}
        {badge && badge > 0 ? (
          <span className="absolute -right-2 -top-2 grid min-w-[15px] place-items-center rounded-full bg-brand-primary px-1 text-[9px] font-bold text-white">
            {badge}
          </span>
        ) : null}
      </span>
      {label}
    </button>
  );
}