import { Hero } from "../components/Hero";
import { BrandStrip } from "../components/BrandStrip";
import { PopularCarousel } from "../components/PopularCarousel";
import { StatsSection } from "../components/StatsSection";
import { WhyUsSection } from "../components/WhyUsSection";
import { NewsletterSection } from "../components/NewsletterSection";
import { Footer } from "../components/Footer";
import { PageTransition } from "../components/PageTransition";
import { usePageMeta } from "../hooks/usePageMeta";

export default function Home() {
  usePageMeta({
    title: "Lumina — Elevated Objects for Modern Living",
    description: "A curated, animated storefront of design-led objects — lighting, ceramics, wearables, and workspace essentials.",
  });

  return (
    <PageTransition>
      <div id="home">
        <Hero />
      </div>
      <BrandStrip />
      <PopularCarousel />
      <StatsSection />
      <div id="why">
        <WhyUsSection />
      </div>
      <div id="newsletter">
        <NewsletterSection />
      </div>
      <div id="contact">
        <Footer />
      </div>
    </PageTransition>
  );
}
