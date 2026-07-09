import { motion } from "framer-motion";

const BRANDS = [
  "AXIOM", "NORDLYS", "MUJI+", "STUDIO ORA", "KINFOLK", "AESOP",
  "MONOCLE", "ATELIER", "&DAUGHTER", "LEMAIRE",
];

export function BrandStrip() {
  return (
    <section
      aria-label="Featured in"
      className="relative mx-auto max-w-7xl px-6 pt-4 pb-10"
    >
      <motion.div
        initial={{ opacity: 0, y: 12 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-80px" }}
        transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
        className="glass rounded-3xl px-6 py-6"
      >
        <div className="mb-4 flex items-center justify-center gap-3 text-[10px] font-bold uppercase tracking-[0.25em] text-slate-400">
          <span className="h-px w-8 bg-slate-300" />
          As featured in
          <span className="h-px w-8 bg-slate-300" />
        </div>
        <div
          className="relative overflow-hidden"
          style={{
            maskImage:
              "linear-gradient(90deg, transparent, #000 12%, #000 88%, transparent)",
          }}
        >
          <div className="flex w-max animate-marquee gap-14 pr-14">
            {[...BRANDS, ...BRANDS].map((b, i) => (
              <span
                key={i}
                className="whitespace-nowrap text-lg font-black tracking-[0.2em] text-slate-400/80 transition-colors hover:text-slate-700"
                style={{ fontFamily: "serif" }}
              >
                {b}
              </span>
            ))}
          </div>
        </div>
      </motion.div>
    </section>
  );
}