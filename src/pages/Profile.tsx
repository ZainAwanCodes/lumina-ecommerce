import { useStore } from "../store/useStore";
import { Footer } from "../components/Footer";
import { Breadcrumbs } from "../components/Breadcrumbs";
import { PageTransition } from "../components/PageTransition";
import { usePageMeta } from "../hooks/usePageMeta";
import { User, Clock, History, Trash2, Tag } from "lucide-react";
import { Link } from "react-router-dom";
import { useOpenProduct } from "../hooks/useProductNavigation";
import { ProductCard } from "../components/ProductCard";
import type { Product } from "../types/product";

export default function Profile() {
  const { recentlyViewed, searchHistory, products } = useStore();
  const openProduct = useOpenProduct();

  usePageMeta({
    title: "Profile Dashboard — Lumina",
    description: "View your search history, recently viewed objects, and details.",
  });

  const viewedProducts = recentlyViewed
    .map((id) => products.find((p) => p.id === id))
    .filter((p): p is Product => p !== undefined);

  const handleClearHistory = () => {
    useStore.setState({ searchHistory: [] });
  };

  const handleClearViewed = () => {
    useStore.setState({ recentlyViewed: [] });
  };

  return (
    <PageTransition>
      <Breadcrumbs items={[{ label: "Profile" }]} />
      
      <div className="mx-auto max-w-7xl px-6 pb-32">
        <h1 className="mb-8 text-3xl font-extrabold tracking-tight">Account Dashboard</h1>
        
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-3">
          {/* User Profile Card */}
          <div className="lg:col-span-1">
            <div className="glass-strong rounded-[32px] p-6 sm:p-8 shadow-xl text-center">
              <div className="mx-auto mb-6 grid size-24 place-items-center rounded-full bg-gradient-to-br from-brand-primary to-brand-secondary text-white shadow-xl shadow-brand-primary/25">
                <User className="size-12" />
              </div>
              <h2 className="text-xl font-extrabold text-slate-900">Alex Lumina</h2>
              <p className="text-xs font-semibold uppercase tracking-wider text-brand-primary mt-1">VIP Member</p>
              
              <div className="mt-8 border-t border-slate-200/60 pt-6 text-left space-y-3 text-sm text-slate-600">
                <div className="flex justify-between">
                  <span className="font-semibold text-slate-400">Email</span>
                  <span className="font-bold text-slate-800">alex@lumina.studio</span>
                </div>
                <div className="flex justify-between">
                  <span className="font-semibold text-slate-400">Joined</span>
                  <span className="font-bold text-slate-800">July 2026</span>
                </div>
                <div className="flex justify-between">
                  <span className="font-semibold text-slate-400">Status</span>
                  <span className="font-bold text-emerald-600">Active</span>
                </div>
              </div>
            </div>
          </div>

          {/* Activity Section */}
          <div className="lg:col-span-2 space-y-8">
            {/* Search History */}
            <div className="glass rounded-[32px] p-6 sm:p-8 shadow-md">
              <div className="mb-6 flex items-center justify-between">
                <h3 className="flex items-center gap-2 text-lg font-bold text-slate-900">
                  <History className="size-5 text-slate-400" /> Search History
                </h3>
                {searchHistory.length > 0 && (
                  <button
                    onClick={handleClearHistory}
                    className="flex items-center gap-1.5 text-xs font-bold text-rose-500 hover:text-rose-600 transition-colors"
                  >
                    <Trash2 className="size-3.5" /> Clear History
                  </button>
                )}
              </div>

              {searchHistory.length === 0 ? (
                <p className="text-sm text-slate-500 leading-normal">
                  No recent searches. Search terms will appear here as tags.
                </p>
              ) : (
                <div className="flex flex-wrap gap-2">
                  {searchHistory.map((query, idx) => (
                    <Link
                      key={`${query}-${idx}`}
                      to={`/search?q=${encodeURIComponent(query)}`}
                      className="inline-flex items-center gap-1.5 rounded-full border border-slate-200 bg-white/70 py-1.5 px-4 text-xs font-semibold text-slate-700 hover:border-brand-primary/40 hover:text-brand-primary transition-all"
                    >
                      <Tag className="size-3 text-slate-400" /> {query}
                    </Link>
                  ))}
                </div>
              )}
            </div>

            {/* Recently Viewed */}
            <div className="glass rounded-[32px] p-6 sm:p-8 shadow-md">
              <div className="mb-6 flex items-center justify-between">
                <h3 className="flex items-center gap-2 text-lg font-bold text-slate-900">
                  <Clock className="size-5 text-slate-400" /> Recently Viewed
                </h3>
                {viewedProducts.length > 0 && (
                  <button
                    onClick={handleClearViewed}
                    className="flex items-center gap-1.5 text-xs font-bold text-rose-500 hover:text-rose-600 transition-colors"
                  >
                    <Trash2 className="size-3.5" /> Clear Items
                  </button>
                )}
              </div>

              {viewedProducts.length === 0 ? (
                <p className="text-sm text-slate-500 leading-normal">
                  Your recently viewed products will be listed here.
                </p>
              ) : (
                <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
                  {viewedProducts.slice(0, 4).map((p, idx) => (
                    <div key={p.id} className="relative">
                      <ProductCard product={p} onOpen={() => openProduct(p)} index={idx} />
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
      <Footer />
    </PageTransition>
  );
}
