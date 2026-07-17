import { CategoriesSection } from "../components/CategoriesSection";
import { Footer } from "../components/Footer";
import { Breadcrumbs } from "../components/Breadcrumbs";
import { PageTransition } from "../components/PageTransition";
import { usePageMeta } from "../hooks/usePageMeta";

export default function Categories() {
  usePageMeta({
    title: "Browse by Craft — Lumina",
    description: "Explore our collection of lighting, ceramics, wearables, objects and other craft elements.",
  });

  return (
    <PageTransition>
      <Breadcrumbs items={[{ label: "Categories" }]} />
      <CategoriesSection />
      <Footer />
    </PageTransition>
  );
}
