import { AnimatePresence, motion } from "framer-motion";
import { Heart, Menu, Search, ShoppingBag, Sparkles, User, X } from "lucide-react";
import { useEffect, useState } from "react";
import { Link, NavLink, useNavigate, useLocation } from "react-router-dom";
import { useStore } from "../store/useStore";

const LINKS = [
  { label: "Home", path: "/" },
  { label: "Categories", path: "/categories" },
  { label: "Featured", path: "/featured" },
  { label: "Shop", path: "/shop" },
  { label: "Deals", path: "/deals" },
  { label: "Reviews", path: "/testimonials" },
  { label: "Contact", path: "/contact" },
];

export function Navbar() {
  const navigate = useNavigate();
  const location = useLocation();
  const cartCount = useStore((s) =>
    Object.values(s.cart).reduce((a, b) => a + b, 0),
  );
  const favCount = useStore((s) => s.favorites.length);
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  // Read search term from URL query parameter if we're on the search page
  const queryParams = new URLSearchParams(location.search);
  const urlSearchVal = queryParams.get("q") || "";
  const [localSearch, setLocalSearch] = useState(urlSearchVal);

  // Keep input in sync with URL search changes
  useEffect(() => {
    setLocalSearch(urlSearchVal);
  }, [urlSearchVal]);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 30);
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

  const handleSearchChange = (val: string) => {
    setLocalSearch(val);
    if (val.trim()) {
      // If not on search page, navigate to search, otherwise replace URL state to prevent bloating history
      const shouldReplace = location.pathname === "/search";
      navigate(`/search?q=${encodeURIComponent(val)}`, { replace: shouldReplace });
    } else {
      navigate(location.pathname === "/search" ? "/shop" : location.pathname);
    }
  };

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (localSearch.trim()) {
      navigate(`/search?q=${encodeURIComponent(localSearch)}`);
    }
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
          <Link to="/" className="flex items-center gap-2">
            <div className="grid size-8 place-items-center rounded-lg bg-gradient-to-br from-brand-primary to-brand-secondary text-white shadow-lg shadow-brand-primary/25">
              <Sparkles className="size-4" strokeWidth={2.5} />
            </div>
            <span className="text-lg font-extrabold tracking-tight text-slate-900">Lumina</span>
          </Link>

          <div className="hidden items-center gap-7 text-sm font-medium md:flex">
            {LINKS.map((l) => {
              return (
                <NavLink
                  key={l.label}
                  to={l.path}
                  end={l.path === "/"}
                  className={({ isActive }) =>
                    `relative py-1 transition-colors ${
                      isActive ? "text-slate-900" : "text-slate-500 hover:text-slate-900"
                    }`
                  }
                >
                  {({ isActive }) => (
                    <>
                      {l.label}
                      {isActive && (
                        <motion.span
                          layoutId="nav-active"
                          className="absolute -bottom-0.5 left-0 right-0 h-0.5 rounded-full bg-gradient-to-r from-brand-primary to-brand-secondary"
                          transition={{ type: "spring", stiffness: 400, damping: 32 }}
                        />
                      )}
                    </>
                  )}
                </NavLink>
              );
            })}
          </div>

          <div className="flex items-center gap-1.5 sm:gap-2">
            <form onSubmit={handleSearchSubmit} className="relative hidden sm:block">
              <Search className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-slate-400" />
              <input
                value={localSearch}
                onChange={(e) => handleSearchChange(e.target.value)}
                placeholder="Search"
                aria-label="Search products"
                className="w-36 rounded-full border border-white/60 bg-white/70 py-1.5 pl-9 pr-3 text-sm outline-none transition-all focus:w-56 focus:border-brand-primary/40 focus:ring-2 focus:ring-brand-primary/20"
              />
            </form>
            <Link to="/wishlist">
              <IconButton aria-label="Wishlist" badge={favCount}>
                <Heart className="size-4" />
              </IconButton>
            </Link>
            <Link to="/cart">
              <IconButton aria-label="Cart" badge={cartCount}>
                <ShoppingBag className="size-4" />
              </IconButton>
            </Link>
            <Link to="/profile" className="hidden sm:grid size-9 place-items-center rounded-full transition-colors hover:bg-white/70">
              <User className="size-4 text-slate-700 hover:text-slate-900" />
            </Link>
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
                  value={localSearch}
                  onChange={(e) => handleSearchChange(e.target.value)}
                  placeholder="Search products"
                  className="w-full rounded-full border border-slate-200 bg-white py-2.5 pl-10 pr-4 text-sm outline-none focus:border-brand-primary/40 focus:ring-2 focus:ring-brand-primary/20"
                />
              </div>

              <nav className="flex flex-col gap-1">
                {LINKS.map((l, i) => (
                  <NavLink
                    key={l.label}
                    to={l.path}
                    end={l.path === "/"}
                    onClick={() => setMenuOpen(false)}
                    className={({ isActive }) =>
                      `flex items-center justify-between rounded-2xl px-4 py-3.5 text-base font-semibold transition-colors ${
                        isActive ? "bg-slate-100 text-slate-900" : "text-slate-800 hover:bg-slate-50"
                      }`
                    }
                  >
                    {l.label}
                    <span className="text-slate-400">→</span>
                  </NavLink>
                ))}
              </nav>

              <div className="mt-auto grid grid-cols-3 gap-2 border-t border-slate-100 pt-6">
                <Link to="/wishlist" onClick={() => setMenuOpen(false)} className="flex">
                  <DrawerAction icon={<Heart className="size-4" />} label="Wishlist" badge={favCount} />
                </Link>
                <Link to="/cart" onClick={() => setMenuOpen(false)} className="flex">
                  <DrawerAction icon={<ShoppingBag className="size-4" />} label="Cart" badge={cartCount} />
                </Link>
                <Link to="/profile" onClick={() => setMenuOpen(false)} className="flex">
                  <DrawerAction icon={<User className="size-4" />} label="Account" />
                </Link>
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
    <div className="relative flex w-full flex-col items-center gap-1.5 rounded-2xl bg-slate-50 py-3 text-[11px] font-semibold text-slate-700 hover:bg-slate-100">
      <span className="relative">
        {icon}
        {badge && badge > 0 ? (
          <span className="absolute -right-2 -top-2 grid min-w-[15px] place-items-center rounded-full bg-brand-primary px-1 text-[9px] font-bold text-white">
            {badge}
          </span>
        ) : null}
      </span>
      {label}
    </div>
  );
}