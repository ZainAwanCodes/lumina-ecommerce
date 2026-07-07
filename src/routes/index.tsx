import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { Toaster } from "sonner";
import { AnimatedBackground } from "../components/AnimatedBackground";
import { Navbar } from "../components/Navbar";
import { Hero } from "../components/Hero";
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

export const Route = createFileRoute("/")({
  component: Index,
});

function Index() {
  const [addOpen, setAddOpen] = useState(false);
  return (
    <div className="min-h-screen bg-brand-bg font-sans text-slate-900 antialiased selection:bg-brand-primary/20">
      <AnimatedBackground />
      <Navbar />
      <main>
        <Hero />
        <CategoriesSection />
        <FeaturedSection />
        <PopularCarousel />
        <FiltersBar />
        <ProductGrid />
        <StatsSection />
        <WhyUsSection />
        <TestimonialsSection />
        <NewsletterSection />
      </main>
      <Footer />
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
