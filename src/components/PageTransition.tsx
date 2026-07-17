import { motion } from "framer-motion";
import type { ReactNode } from "react";

interface Props {
  children: ReactNode;
  className?: string;
}

const variants = {
  initial: { opacity: 0, y: 12 },
  animate: { opacity: 1, y: 0 },
  exit: { opacity: 0, y: -8 },
};

export function PageTransition({ children, className = "" }: Props) {
  return (
    <motion.div
      initial="initial"
      animate="animate"
      exit="exit"
      variants={variants}
      transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

export function PageSkeleton() {
  return (
    <div className="mx-auto max-w-7xl animate-pulse px-6 pt-32 pb-24" aria-hidden>
      <div className="mb-8 h-8 w-48 rounded-full bg-slate-200/80" />
      <div className="mb-4 h-12 w-2/3 max-w-lg rounded-2xl bg-slate-200/80" />
      <div className="mb-12 h-4 w-full max-w-md rounded-full bg-slate-100" />
      <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-3">
        {Array.from({ length: 6 }).map((_, i) => (
          <div key={i} className="h-80 rounded-[28px] bg-slate-100/80" />
        ))}
      </div>
    </div>
  );
}
