import { motion } from "framer-motion";
import { Mail, Send } from "lucide-react";
import { useState } from "react";
import { toast } from "sonner";

export function NewsletterSection() {
  const [email, setEmail] = useState("");
  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!/.+@.+\..+/.test(email)) {
      toast.error("Please enter a valid email");
      return;
    }
    toast.success("You're on the list. Welcome.");
    setEmail("");
  };

  return (
    <section className="mx-auto max-w-7xl px-6 py-24">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="relative overflow-hidden rounded-[36px] bg-gradient-to-br from-indigo-100 via-white to-pink-100 p-10 shadow-lg ring-1 ring-white/60 sm:p-14"
      >
        <motion.div
          animate={{ y: [0, -20, 0], x: [0, 10, 0] }}
          transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
          className="pointer-events-none absolute -right-20 -top-20 size-64 rounded-full bg-brand-primary/25 blur-3xl"
        />
        <motion.div
          animate={{ y: [0, 20, 0], x: [0, -10, 0] }}
          transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }}
          className="pointer-events-none absolute -bottom-20 -left-20 size-64 rounded-full bg-brand-secondary/25 blur-3xl"
        />

        <div className="relative grid gap-8 md:grid-cols-2 md:items-center">
          <div>
            <span className="inline-flex items-center gap-2 rounded-full bg-white/70 px-4 py-1.5 text-[11px] font-bold uppercase tracking-widest text-brand-primary backdrop-blur-md">
              <Mail className="size-3" /> Newsletter
            </span>
            <h2 className="mt-4 text-3xl font-extrabold tracking-tight sm:text-4xl">
              Whispered releases, in your inbox.
            </h2>
            <p className="mt-3 max-w-md text-sm text-slate-600">
              Join 12,000 collectors receiving early access, editorial notes, and studio drops.
            </p>
          </div>

          <form onSubmit={submit} className="relative">
            <div className="glass flex items-center gap-2 rounded-full p-2 pl-5">
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="you@studio.com"
                className="flex-1 bg-transparent text-sm outline-none placeholder:text-slate-400"
              />
              <motion.button
                type="submit"
                whileHover={{ scale: 1.05, x: 2 }}
                whileTap={{ scale: 0.95 }}
                className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-brand-primary to-brand-secondary px-5 py-3 text-sm font-bold text-white shadow-lg shadow-brand-primary/30"
              >
                Subscribe <Send className="size-3.5" />
              </motion.button>
            </div>
          </form>
        </div>
      </motion.div>
    </section>
  );
}