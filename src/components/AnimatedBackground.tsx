export function AnimatedBackground() {
  return (
    <div
      aria-hidden
      className="pointer-events-none fixed inset-0 -z-10 overflow-hidden [contain:strict]"
    >
      <div className="absolute -top-[10%] -left-[10%] h-[45%] w-[45%] rounded-full bg-brand-primary/15 blur-[90px] will-change-transform animate-blob [transform:translateZ(0)]" />
      <div
        className="absolute -bottom-[15%] right-[10%] h-[45%] w-[45%] rounded-full bg-brand-secondary/12 blur-[90px] will-change-transform animate-blob [transform:translateZ(0)]"
        style={{ animationDelay: "-8s" }}
      />
    </div>
  );
}