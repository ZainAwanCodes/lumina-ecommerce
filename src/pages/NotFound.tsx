import { Link } from "react-router-dom";
import { Footer } from "../components/Footer";
import { PageTransition } from "../components/PageTransition";
import { usePageMeta } from "../hooks/usePageMeta";
import { HelpCircle, ArrowLeft } from "lucide-react";

export default function NotFound() {
  usePageMeta({
    title: "Page Not Found — Lumina",
    description: "The requested page does not exist or has been moved.",
  });

  return (
    <PageTransition className="flex min-h-screen flex-col">
      <div className="flex flex-1 items-center justify-center px-6 py-32 text-center">
        <div className="glass max-w-md rounded-[32px] p-8 sm:p-12 shadow-2xl">
          <div className="mx-auto mb-6 grid size-16 place-items-center rounded-2xl bg-slate-50 text-slate-400 shadow-lg">
            <HelpCircle className="size-8" />
          </div>
          <h1 className="text-4xl font-extrabold tracking-tight text-slate-900">404</h1>
          <h2 className="mt-2 text-lg font-bold text-slate-700">Page not found</h2>
          <p className="mt-3 text-sm leading-relaxed text-slate-500">
            The page you're looking for doesn't exist, has been removed, or was deleted.
          </p>
          <div className="mt-8 flex flex-col gap-2">
            <Link
              to="/"
              className="inline-flex items-center justify-center gap-2 rounded-full bg-gradient-to-r from-brand-primary to-brand-secondary py-3 px-6 font-bold text-white shadow-xl shadow-brand-primary/20 hover:scale-102 transition-transform"
            >
              <ArrowLeft className="size-4" /> Go Back Home
            </Link>
            <Link
              to="/shop"
              className="rounded-full border border-slate-200 bg-white/70 py-3 text-sm font-bold text-slate-700 hover:bg-slate-50"
            >
              Explore Shop
            </Link>
          </div>
        </div>
      </div>
      <Footer />
    </PageTransition>
  );
}
