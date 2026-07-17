import { useEffect } from "react";
import { useParams, Link } from "react-router-dom";
import { useStore } from "../store/useStore";
import { CATEGORIES } from "../lib/validation";
import { slugToCategory, categoryToSlug } from "../utils/slug";
import { FiltersBar } from "../components/FiltersBar";
import { ProductGrid } from "../components/ProductGrid";
import { Footer } from "../components/Footer";
import { Breadcrumbs } from "../components/Breadcrumbs";
import { PageTransition } from "../components/PageTransition";
import { usePageMeta } from "../hooks/usePageMeta";
import { AlertCircle, ArrowLeft } from "lucide-react";

export default function CategoryDetail() {
  const { categoryName } = useParams<{ categoryName: string }>();
  const setCategory = useStore((s) => s.setCategory);
  
  const resolvedCategory = categoryName 
    ? slugToCategory(categoryName, CATEGORIES) 
    : null;

  usePageMeta({
    title: resolvedCategory ? `${resolvedCategory} — Lumina` : "Category Not Found",
    description: resolvedCategory ? `Browse our curated collection of ${resolvedCategory} pieces.` : "The requested category could not be found.",
  });

  useEffect(() => {
    if (resolvedCategory) {
      setCategory(resolvedCategory);
    }
  }, [resolvedCategory, setCategory]);

  if (!resolvedCategory) {
    return (
      <PageTransition className="flex min-h-screen flex-col items-center justify-center px-6 py-32 text-center">
        <div className="glass max-w-md rounded-[32px] p-8 sm:p-12 shadow-2xl">
          <div className="mx-auto mb-6 grid size-16 place-items-center rounded-2xl bg-rose-50 text-rose-500 shadow-lg shadow-rose-500/10">
            <AlertCircle className="size-8" />
          </div>
          <h1 className="text-2xl font-bold tracking-tight text-slate-900">Category Not Found</h1>
          <p className="mt-3 text-sm leading-relaxed text-slate-500">
            The category <code className="rounded-md bg-slate-100 px-1.5 py-0.5 font-mono text-slate-800">"{categoryName}"</code> doesn't exist in our catalog.
          </p>
          <div className="mt-8 flex flex-col gap-2">
            <Link
              to="/categories"
              className="inline-flex items-center justify-center gap-2 rounded-full bg-gradient-to-r from-brand-primary to-brand-secondary py-3 px-6 font-bold text-white shadow-xl shadow-brand-primary/20 hover:scale-102 transition-transform"
            >
              <ArrowLeft className="size-4" /> Browse Categories
            </Link>
            <Link
              to="/shop"
              className="rounded-full border border-slate-200 bg-white/70 py-3 text-sm font-bold text-slate-700 hover:bg-slate-50"
            >
              Go to Shop
            </Link>
          </div>
        </div>
      </PageTransition>
    );
  }

  return (
    <PageTransition>
      <Breadcrumbs
        items={[
          { label: "Categories", to: "/categories" },
          { label: resolvedCategory }
        ]}
      />
      <FiltersBar />
      <ProductGrid />
      <Footer />
    </PageTransition>
  );
}
