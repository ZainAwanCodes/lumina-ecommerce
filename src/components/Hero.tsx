import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";

const container = {
  hidden: {},
  show: { transition: { staggerChildren: 0.09, delayChildren: 0.1 } },
};
const item = {
  hidden: { opacity: 0, y: 24 },
  show: { opacity: 1, y: 0, transition: { duration: 0.8, ease: [0.16, 1, 0.3, 1] as const } },
};

const wordContainer = {
  hidden: {},
  show: { transition: { staggerChildren: 0.11, delayChildren: 0.25 } },
};
const wordItem = {
  hidden: { opacity: 0, y: "100%", rotateX: -35 },
  show: {
    opacity: 1,
    y: 0,
    rotateX: 0,
    transition: { duration: 0.9, ease: [0.22, 1, 0.36, 1] as const },
  },
};

function AnimatedHeadline() {
  const line1 = ["The", "future", "of"];
  return (
    <motion.h1
      variants={item}
      className="mb-8 text-5xl font-extrabold leading-[1.02] tracking-tight text-balance sm:text-7xl md:text-8xl [perspective:1000px]"
    >
      <motion.span
        variants={wordContainer}
        initial="hidden"
        animate="show"
        className="flex flex-wrap justify-center gap-x-4"
      >
        {line1.map((w, i) => (
          <span key={i} className="inline-block overflow-hidden pb-2">
            <motion.span variants={wordItem} className="inline-block will-change-transform">
              {w}
            </motion.span>
          </span>
        ))}
        <span className="inline-block overflow-hidden pb-2">
          <motion.span
            variants={wordItem}
            className="inline-block bg-[length:200%_100%] bg-clip-text text-transparent will-change-transform"
            style={{
              backgroundImage:
                "linear-gradient(90deg,#6366f1,#c4b5fd,#ec4899,#6366f1)",
            }}
            animate={{ backgroundPosition: ["0% 50%", "200% 50%"] }}
            transition={{ duration: 8, repeat: Infinity, ease: "linear" }}
          >
            Atmosphere.
          </motion.span>
        </span>
      </motion.span>
    </motion.h1>
  );
}

export function Hero() {
  return (
    <section className="relative px-6 pt-40 pb-24 sm:pt-48">
      <motion.div
        variants={container}
        initial="hidden"
        animate="show"
        className="mx-auto max-w-5xl text-center"
      >
        <motion.div
          variants={item}
          className="mb-8 inline-flex items-center gap-2 rounded-full border border-white/70 bg-white/60 px-4 py-1.5 text-xs font-semibold text-brand-primary shadow-sm backdrop-blur-md"
        >
          <span className="relative flex size-2">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-brand-primary opacity-75" />
            <span className="relative inline-flex size-2 rounded-full bg-brand-primary" />
          </span>
          NEW COLLECTION — SPRING 2026
        </motion.div>

        <AnimatedHeadline />

        <motion.p
          variants={item}
          className="mx-auto mb-12 max-w-xl text-lg leading-relaxed text-slate-600 text-pretty"
        >
          A curated selection of elevated living essentials designed with a focus on tactile
          serenity and modern minimalism.
        </motion.p>

        <motion.div variants={item} className="flex flex-col items-center justify-center gap-3 sm:flex-row">
          <motion.button
            whileHover={{ y: -2 }}
            whileTap={{ scale: 0.97 }}
            onClick={() => document.getElementById("shop")?.scrollIntoView({ behavior: "smooth" })}
            className="group inline-flex items-center gap-2 rounded-full bg-slate-900 px-8 py-4 font-semibold text-white shadow-[0_20px_50px_-15px_rgba(99,102,241,0.6)] transition-all hover:bg-gradient-to-r hover:from-brand-primary hover:to-brand-secondary"
          >
            Explore Shop
            <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" />
          </motion.button>
          <motion.button
            whileHover={{ y: -2 }}
            whileTap={{ scale: 0.97 }}
            className="glass rounded-full px-8 py-4 font-semibold text-slate-800 transition-all hover:bg-white"
          >
            View Lookbook
          </motion.button>
        </motion.div>
      </motion.div>
    </section>
  );
}