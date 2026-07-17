import { Footer } from "../components/Footer";
import { Breadcrumbs } from "../components/Breadcrumbs";
import { PageTransition } from "../components/PageTransition";
import { usePageMeta } from "../hooks/usePageMeta";

export default function Contact() {
  usePageMeta({
    title: "Contact Us — Lumina Studio",
    description: "Get in touch with Lumina Studio. Our support team is here to assist you with inquiries.",
  });

  return (
    <PageTransition>
      <Breadcrumbs items={[{ label: "Contact" }]} />
      <div className="mx-auto max-w-4xl px-6 pt-12 pb-24 text-center">
        <h1 className="text-4xl font-extrabold tracking-tight sm:text-5xl">
          Let's connect
        </h1>
        <p className="mx-auto mt-4 max-w-xl text-slate-500">
          Have a question about a piece, custom curation, or an order? Our studio team is at your disposal.
        </p>
      </div>
      <Footer />
    </PageTransition>
  );
}
