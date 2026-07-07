import { motion, useInView, useMotionValue, useSpring, useTransform } from "framer-motion";
import { useEffect, useRef, useState } from "react";

const STATS = [
  { label: "Products", value: 1240, suffix: "+" },
  { label: "Customers", value: 89000, suffix: "+" },
  { label: "Orders shipped", value: 250000, suffix: "+" },
  { label: "Partner brands", value: 65, suffix: "" },
];

function Counter({ to, suffix }: { to: number; suffix: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, margin: "-40px" });
  const mv = useMotionValue(0);
  const spring = useSpring(mv, { stiffness: 60, damping: 20 });
  const rounded = useTransform(spring, (v) => Math.floor(v).toLocaleString());
  const [text, setText] = useState("0");

  useEffect(() => {
    if (inView) mv.set(to);
  }, [inView, mv, to]);
  useEffect(() => rounded.on("change", setText), [rounded]);

  return (
    <span ref={ref}>
      {text}
      {suffix}
    </span>
  );
}

export function StatsSection() {
  return (
    <section className="mx-auto max-w-7xl px-6 py-16">
      <div className="glass grid grid-cols-2 gap-6 rounded-[32px] p-8 md:grid-cols-4">
        {STATS.map((s, i) => (
          <motion.div
            key={s.label}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.08 }}
            className="text-center"
          >
            <div className="bg-gradient-to-r from-brand-primary to-brand-secondary bg-clip-text text-4xl font-extrabold tracking-tight text-transparent sm:text-5xl">
              <Counter to={s.value} suffix={s.suffix} />
            </div>
            <div className="mt-2 text-xs font-bold uppercase tracking-widest text-slate-500">
              {s.label}
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}