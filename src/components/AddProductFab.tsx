import { motion } from "framer-motion";
import { Plus } from "lucide-react";

export function AddProductFab({ onClick }: { onClick: () => void }) {
  return (
    <motion.button
      onClick={onClick}
      initial={{ scale: 0, opacity: 0 }}
      animate={{ scale: 1, opacity: 1 }}
      transition={{ delay: 0.6, type: "spring", stiffness: 260, damping: 20 }}
      whileHover={{ scale: 1.08 }}
      whileTap={{ scale: 0.95 }}
      className="group fixed bottom-6 right-6 z-40 sm:bottom-8 sm:right-8"
      aria-label="Add product"
    >
      <span className="absolute inset-0 -z-10 rounded-full bg-gradient-to-br from-brand-primary to-brand-secondary opacity-70 blur-2xl transition-all group-hover:opacity-100 group-hover:blur-[36px]" />
      <span
        className="absolute inset-0 -z-10 rounded-full bg-brand-primary/40"
        style={{ animation: "blob-float 6s ease-in-out infinite" }}
      />
      <div className="relative grid size-16 place-items-center rounded-full bg-gradient-to-br from-brand-primary to-brand-secondary text-white shadow-2xl shadow-brand-primary/40 ring-4 ring-white/50">
        <motion.span
          animate={{ rotate: [0, 0, 0] }}
          whileHover={{ rotate: 90 }}
          transition={{ duration: 0.3 }}
          className="flex"
        >
          <Plus className="size-7" strokeWidth={2.5} />
        </motion.span>
      </div>
      <span className="pointer-events-none absolute right-full top-1/2 mr-4 -translate-y-1/2 whitespace-nowrap rounded-full bg-slate-900 px-3 py-1.5 text-xs font-bold text-white opacity-0 translate-x-4 transition-all group-hover:opacity-100 group-hover:translate-x-0">
        Add piece
      </span>
    </motion.button>
  );
}