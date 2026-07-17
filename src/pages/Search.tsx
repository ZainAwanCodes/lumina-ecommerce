import { useEffect } from "react";
import { useLocation } from "react-router-dom";
import { useStore } from "../store/useStore";
import { FiltersBar } from "../components/FiltersBar";
import { ProductGrid } from "../components/ProductGrid";
import { Footer } from "../components/Footer";
import { Breadcrumbs } from "../components/Breadcrumbs";
import { PageTransition } from "../components/PageTransition";
import { usePageMeta } from "../hooks/usePageMeta";
import type { SortOption } from "../types/product";

export default function Search() {
  const location = useLocation();
  
  const setSearch = useStore((s) => s.setSearch);
  const setCategory = useStore((s) => s.setCategory);
  const setSort = useStore((s) => s.setSort);
  const addSearchHistory = useStore((s) => s.addSearchHistory);

  const queryParams = new URLSearchParams(location.search);
  const q = queryParams.get("q") || "";
  const category = queryParams.get("category") || "All";
  const sort = (queryParams.get("sort") as SortOption) || "newest";

  usePageMeta({
    title: q ? `Search: "${q}" — Lumina` : "Search Products — Lumina",
    description: `Search results for "${q}" in catalog.`,
  });

  // Keep Zustand store in sync with URL search query params
  useEffect(() => {
    setSearch(q);
    setCategory(category);
    setSort(sort);
    
    if (q.trim()) {
      addSearchHistory(q);
    }
  }, [q, category, sort, setSearch, setCategory, setSort, addSearchHistory]);

  return (
    <PageTransition>
      <Breadcrumbs items={[{ label: "Search" }]} />
      <div className="mx-auto max-w-7xl px-6 pb-6">
        <h1 className="text-3xl font-extrabold tracking-tight">
          {q ? (
            <>
              Search results for <span className="bg-gradient-to-r from-brand-primary to-brand-secondary bg-clip-text text-transparent">"{q}"</span>
            </>
          ) : (
            "Curated Search"
          )}
        </h1>
        <p className="mt-1 text-sm text-slate-500">
          Find your next elevated design object.
        </p>
      </div>
      <FiltersBar />
      <ProductGrid />
      <Footer />
    </PageTransition>
  );
}
