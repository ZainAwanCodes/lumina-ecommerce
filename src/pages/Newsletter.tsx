import { NewsletterSection } from "../components/NewsletterSection";
import { Footer } from "../components/Footer";
import { Breadcrumbs } from "../components/Breadcrumbs";
import { PageTransition } from "../components/PageTransition";
import { usePageMeta } from "../hooks/usePageMeta";

export default function Newsletter() {
  usePageMeta({
    title: "Newsletter Signup — Lumina",
    description: "Subscribe to our curated design and objects newsletter for weekly inspiration.",
  });

  return (
    <PageTransition>
      <Breadcrumbs items={[{ label: "Newsletter" }]} />
      <div className="pt-8">
        <NewsletterSection />
      </div>
      <Footer />
    </PageTransition>
  );
}
