import { TestimonialsSection } from "../components/TestimonialsSection";
import { Footer } from "../components/Footer";
import { Breadcrumbs } from "../components/Breadcrumbs";
import { PageTransition } from "../components/PageTransition";
import { usePageMeta } from "../hooks/usePageMeta";

export default function Testimonials() {
  usePageMeta({
    title: "Client Testimonials — Lumina",
    description: "Read reviews from our community of modern living space designers.",
  });

  return (
    <PageTransition>
      <Breadcrumbs items={[{ label: "Testimonials" }]} />
      <TestimonialsSection />
      <Footer />
    </PageTransition>
  );
}
