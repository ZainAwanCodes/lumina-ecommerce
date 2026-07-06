export function AnimatedBackground() {
  return (
    <div className="pointer-events-none fixed inset-0 -z-10 overflow-hidden">
      <div className="absolute -top-[10%] -left-[10%] h-[45%] w-[45%] rounded-full bg-brand-primary/15 blur-[130px] animate-blob" />
      <div
        className="absolute top-[15%] -right-[10%] h-[45%] w-[45%] rounded-full bg-brand-secondary/12 blur-[130px] animate-blob"
        style={{ animationDelay: "-6s" }}
      />
      <div
        className="absolute -bottom-[15%] left-[20%] h-[45%] w-[55%] rounded-full bg-brand-sky/12 blur-[130px] animate-blob"
        style={{ animationDelay: "-12s" }}
      />
      <div
        className="absolute top-[45%] left-[45%] h-[30%] w-[30%] rounded-full bg-brand-mint/12 blur-[120px] animate-blob"
        style={{ animationDelay: "-3s" }}
      />
    </div>
  );
}