import { Truck, Sparkles, Gift, Zap, ShieldCheck } from "lucide-react";

const MESSAGES = [
  { icon: Truck, text: "Free shipping on orders over $150" },
  { icon: Sparkles, text: "New Spring 2026 collection just landed" },
  { icon: Gift, text: "Members save an extra 10% at checkout" },
  { icon: Zap, text: "Flash sale — up to 70% off select items" },
  { icon: ShieldCheck, text: "5-year quality warranty on every piece" },
];

export function MarqueeBar() {
  const items = [...MESSAGES, ...MESSAGES];
  return (
    <div className="relative z-40 overflow-hidden border-b border-white/50 bg-gradient-to-r from-brand-primary via-brand-lavender to-brand-secondary text-white">
      <div className="flex animate-marquee whitespace-nowrap py-2 will-change-transform">
        {items.map((m, i) => {
          const Icon = m.icon;
          return (
            <div key={i} className="mx-8 inline-flex items-center gap-2 text-[11px] font-semibold uppercase tracking-widest">
              <Icon className="size-3.5" strokeWidth={2.5} />
              {m.text}
            </div>
          );
        })}
      </div>
    </div>
  );
}