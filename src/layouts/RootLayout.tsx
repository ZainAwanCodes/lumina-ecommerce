import { useState } from "react";
import { Outlet } from "react-router-dom";
import { Toaster } from "sonner";
import { AnimatedBackground } from "../components/AnimatedBackground";
import { Navbar } from "../components/Navbar";
import { MarqueeBar } from "../components/MarqueeBar";
import { ScrollProgress } from "../components/ScrollProgress";
import { AddProductFab } from "../components/AddProductFab";
import { AddProductModal } from "../components/AddProductModal";
import { BackToTop } from "../components/BackToTop";

export function RootLayout() {
  const [addOpen, setAddOpen] = useState(false);

  return (
    <div className="min-h-screen bg-brand-bg font-sans text-slate-900 antialiased selection:bg-brand-primary/20">
      <AnimatedBackground />
      <ScrollProgress />
      <MarqueeBar />
      <Navbar />
      
      {/* Main page content area */}
      <main className="relative z-10 min-h-screen">
        <Outlet />
      </main>

      <AddProductFab onClick={() => setAddOpen(true)} />
      <AddProductModal open={addOpen} onClose={() => setAddOpen(false)} />
      <BackToTop />
      
      <Toaster
        position="bottom-center"
        toastOptions={{
          className: "!rounded-full !border !border-white/60 !bg-white/90 !backdrop-blur-md",
        }}
      />
    </div>
  );
}
