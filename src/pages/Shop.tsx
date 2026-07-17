import { useEffect } from "react";
import { FiltersBar } from "../components/FiltersBar";
import { ProductGrid } from "../components/ProductGrid";
import { Footer } from "../components/Footer";
import { Breadcrumbs } from "../components/Breadcrumbs";
import { PageTransition } from "../components/PageTransition";
import { usePageMeta } from "../hooks/usePageMeta";
import { useStore } from "../store/useStore";

export default function Shop() {
  usePageMeta({
    title: "Shop Catalog — Lumina",
    description: "Browse our entire curated catalog of design-led premium objects.",
  });

  const setCategory = useStore((s) => s.setCategory);

  // When visiting the shop, default the category filter to All
  useEffect(() => {
    setCategory("All");
  }, [setCategory]);

  return (
    <PageTransition>
      <Breadcrumbs items={[{ label: "Shop" }]} />
      <FiltersBar />
      <ProductGrid />
      <Footer />
    </PageTransition>
  );
}
