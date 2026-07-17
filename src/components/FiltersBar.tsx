import { motion } from "framer-motion";
import { useStore } from "../store/useStore";
import { CATEGORIES } from "../lib/validation";
import type { SortOption } from "../types/product";
import { useLocation, useNavigate } from "react-router-dom";
import { categoryToSlug } from "../utils/slug";

const SORT_LABELS: Record<SortOption, string> = {
  newest: "Newest",
  oldest: "Oldest",
  "price-asc": "Price: Low → High",
  "price-desc": "Price: High → Low",
  name: "Alphabetical",
};

export function FiltersBar() {
  const category = useStore((s) => s.category);
  const setCategory = useStore((s) => s.setCategory);
  const sort = useStore((s) => s.sort);
  const setSort = useStore((s) => s.setSort);
  const navigate = useNavigate();
  const location = useLocation();

  const cats = ["All", ...CATEGORIES];

  const handleCategoryClick = (c: string) => {
    setCategory(c);
    if (location.pathname === "/search") {
      const params = new URLSearchParams(location.search);
      if (c === "All") {
        params.delete("category");
      } else {
        params.set("category", c);
      }
      navigate(`/search?${params.toString()}`);
    } else {
      if (c === "All") {
        navigate("/shop");
      } else {
        navigate(`/category/${categoryToSlug(c)}`);
      }
    }
  };

  const handleSortChange = (s: SortOption) => {
    setSort(s);
    const params = new URLSearchParams(location.search);
    params.set("sort", s);
    navigate({ search: params.toString() });
  };

  return (
    <div className="mx-auto mb-12 flex max-w-7xl flex-col gap-6 border-b border-slate-200/60 px-6 pb-8 md:flex-row md:items-center md:justify-between">
      <div className="no-scrollbar flex items-center gap-2 overflow-x-auto pb-1 md:pb-0">
        {cats.map((c) => {
          const active = c === category;
          return (
            <button
              key={c}
              onClick={() => handleCategoryClick(c)}
              className="relative whitespace-nowrap rounded-full px-5 py-2 text-sm font-semibold transition-colors"
            >
              {active && (
                <motion.span
                  layoutId="filter-active"
                  transition={{ type: "spring", stiffness: 400, damping: 32 }}
                  className="absolute inset-0 rounded-full bg-gradient-to-r from-slate-900 to-slate-700 shadow-lg shadow-slate-900/20"
                />
              )}
              <span className={`relative ${active ? "text-white" : "text-slate-600 hover:text-slate-900"}`}>
                {c}
              </span>
            </button>
          );
        })}
      </div>

      <div className="flex items-center gap-3">
        <span className="text-sm font-medium text-slate-400">Sort</span>
        <div className="relative">
          <select
            value={sort}
            onChange={(e) => handleSortChange(e.target.value as SortOption)}
            className="cursor-pointer appearance-none rounded-full border border-slate-200 bg-white/70 py-2 pl-4 pr-9 text-sm font-semibold outline-none transition-colors hover:border-brand-primary/40 focus:ring-2 focus:ring-brand-primary/20"
          >
            {(Object.keys(SORT_LABELS) as SortOption[]).map((k) => (
              <option key={k} value={k}>
                {SORT_LABELS[k]}
              </option>
            ))}
          </select>
          <span className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 text-slate-400">▾</span>
        </div>
      </div>
    </div>
  );
}