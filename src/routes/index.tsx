import { createFileRoute } from "@tanstack/react-router";
import { lazy, Suspense, useState } from "react";
import { Toaster } from "sonner";
import { AnimatedBackground } from "../components/AnimatedBackground";
import { Navbar } from "../components/Navbar";
import { MarqueeBar } from "../components/MarqueeBar";
import { Hero } from "../components/Hero";
import { BrandStrip } from "../components/BrandStrip";
import { ScrollProgress } from "../components/ScrollProgress";
import { FiltersBar } from "../components/FiltersBar";
import { ProductGrid } from "../components/ProductGrid";
import { AddProductFab } from "../components/AddProductFab";
import { AddProductModal } from "../components/AddProductModal";
import { BackToTop } from "../components/BackToTop";

// Lazy-load below-the-fold sections to reduce initial JS
const PromoBanners = lazy(() => import("../components/PromoBanners").then(m => ({ default: m.PromoBanners })));
const CategoriesSection = lazy(() => import("../components/CategoriesSection").then(m => ({ default: m.CategoriesSection })));
const FeaturedSection = lazy(() => import("../components/FeaturedSection").then(m => ({ default: m.FeaturedSection })));
const PopularCarousel = lazy(() => import("../components/PopularCarousel").then(m => ({ default: m.PopularCarousel })));
const StatsSection = lazy(() => import("../components/StatsSection").then(m => ({ default: m.StatsSection })));
const WhyUsSection = lazy(() => import("../components/WhyUsSection").then(m => ({ default: m.WhyUsSection })));
const TestimonialsSection = lazy(() => import("../components/TestimonialsSection").then(m => ({ default: m.TestimonialsSection })));
const NewsletterSection = lazy(() => import("../components/NewsletterSection").then(m => ({ default: m.NewsletterSection })));
const Footer = lazy(() => import("../components/Footer").then(m => ({ default: m.Footer })));

const Fallback = () => <div className="h-48" aria-hidden />;

export const Route = createFileRoute("/")({
  component: Index,
});

function Index() {
  const [addOpen, setAddOpen] = useState(false);
  return (
    <div className="min-h-screen bg-brand-bg font-sans text-slate-900 antialiased selection:bg-brand-primary/20">
      <AnimatedBackground />
      <ScrollProgress />
      <MarqueeBar />
      <Navbar />
      <main>
        <div id="home"><Hero /></div>
        <BrandStrip />
        <Suspense fallback={<Fallback />}>
          <div id="deals"><PromoBanners /></div>
          <div id="categories"><CategoriesSection /></div>
          <div id="featured"><FeaturedSection /></div>
          <PopularCarousel />
          <FiltersBar />
          <ProductGrid />
          <StatsSection />
          <div id="why"><WhyUsSection /></div>
          <div id="testimonials"><TestimonialsSection /></div>
          <div id="newsletter"><NewsletterSection /></div>
        </Suspense>
      </main>
      <Suspense fallback={<Fallback />}>
        <div id="contact"><Footer /></div>
      </Suspense>
      <AddProductFab onClick={() => setAddOpen(true)} />
      <AddProductModal open={addOpen} onClose={() => setAddOpen(false)} />
      <BackToTop />
      <Toaster
        position="bottom-center"
        toastOptions={{
          className: "!rounded-full !border !border-white/60 !bg-white/90 !backdrop-blur-md",
        }}
      />
    </div>
  );
}
