import { PromoBanners } from "../components/PromoBanners";
import { Footer } from "../components/Footer";
import { Breadcrumbs } from "../components/Breadcrumbs";
import { PageTransition } from "../components/PageTransition";
import { usePageMeta } from "../hooks/usePageMeta";

export default function Deals() {
  usePageMeta({
    title: "Special Offers & Deals — Lumina",
    description: "Browse discounted premium pieces and limited time curated bundles.",
  });

  return (
    <PageTransition>
      <Breadcrumbs items={[{ label: "Deals" }]} />
      <PromoBanners />
      <Footer />
    </PageTransition>
  );
}
