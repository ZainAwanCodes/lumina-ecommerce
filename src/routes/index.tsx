import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { Toaster } from "sonner";
import { AnimatedBackground } from "../components/AnimatedBackground";
import { Navbar } from "../components/Navbar";
import { MarqueeBar } from "../components/MarqueeBar";
import { Hero } from "../components/Hero";
import { PromoBanners } from "../components/PromoBanners";
import { FiltersBar } from "../components/FiltersBar";
import { ProductGrid } from "../components/ProductGrid";
import { AddProductFab } from "../components/AddProductFab";
import { AddProductModal } from "../components/AddProductModal";
import { Footer } from "../components/Footer";
import { CategoriesSection } from "../components/CategoriesSection";
import { FeaturedSection } from "../components/FeaturedSection";
import { PopularCarousel } from "../components/PopularCarousel";
import { WhyUsSection } from "../components/WhyUsSection";
import { TestimonialsSection } from "../components/TestimonialsSection";
import { NewsletterSection } from "../components/NewsletterSection";
import { StatsSection } from "../components/StatsSection";
import { BackToTop } from "../components/BackToTop";
import { ScrollProgress } from "../components/ScrollProgress";
import { BrandStrip } from "../components/BrandStrip";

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
      </main>
      <div id="contact"><Footer /></div>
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
