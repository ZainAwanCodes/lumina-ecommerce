import { FeaturedSection } from "../components/FeaturedSection";
import { Footer } from "../components/Footer";
import { Breadcrumbs } from "../components/Breadcrumbs";
import { PageTransition } from "../components/PageTransition";
import { usePageMeta } from "../hooks/usePageMeta";

export default function Featured() {
  usePageMeta({
    title: "Curated Featured — Lumina",
    description: "Discover our highlighted selection of design objects.",
  });

  return (
    <PageTransition>
      <Breadcrumbs items={[{ label: "Featured" }]} />
      <FeaturedSection />
      <Footer />
    </PageTransition>
  );
}
