import { lazy, Suspense } from "react";
import { BrowserRouter, Route, Routes, useLocation } from "react-router-dom";
import { PageSkeleton } from "./components/PageTransition";
import { RootLayout } from "./layouts/RootLayout";
import { AnimatePresence } from "framer-motion";

// Lazy pages
const Home = lazy(() => import("./pages/Home"));
const Shop = lazy(() => import("./pages/Shop"));
const Categories = lazy(() => import("./pages/Categories"));
const CategoryDetail = lazy(() => import("./pages/CategoryDetail"));
const Featured = lazy(() => import("./pages/Featured"));
const Deals = lazy(() => import("./pages/Deals"));
const Testimonials = lazy(() => import("./pages/Testimonials"));
const Newsletter = lazy(() => import("./pages/Newsletter"));
const Contact = lazy(() => import("./pages/Contact"));
const Search = lazy(() => import("./pages/Search"));
const Cart = lazy(() => import("./pages/Cart"));
const Wishlist = lazy(() => import("./pages/Wishlist"));
const Profile = lazy(() => import("./pages/Profile"));
const NotFound = lazy(() => import("./pages/NotFound"));

// Dynamic product route loader
const ProductModalRoute = lazy(() => import("./pages/ProductModalRoute"));

function AppContent() {
  const location = useLocation();

  // If there's a background location in state, use it for matching standard page routes.
  const state = location.state as { backgroundLocation?: Location } | undefined;
  const currentLoc = state?.backgroundLocation || location;

  return (
    <>
      <Suspense fallback={<PageSkeleton />}>
        <AnimatePresence mode="wait">
          <Routes location={currentLoc} key={currentLoc.pathname}>
            <Route path="/" element={<RootLayout />}>
              <Route index element={<Home />} />
              <Route path="shop" element={<Shop />} />
              <Route path="categories" element={<Categories />} />
              <Route path="category/:categoryName" element={<CategoryDetail />} />
              <Route path="featured" element={<Featured />} />
              <Route path="deals" element={<Deals />} />
              <Route path="testimonials" element={<Testimonials />} />
              <Route path="newsletter" element={<Newsletter />} />
              <Route path="contact" element={<Contact />} />
              <Route path="search" element={<Search />} />
              <Route path="cart" element={<Cart />} />
              <Route path="wishlist" element={<Wishlist />} />
              <Route path="profile" element={<Profile />} />
              
              {/* Standalone product path rendering (when refreshed directly) */}
              <Route path="product/:slug" element={<ProductModalRoute isStandalone />} />
              
              {/* Catch-all 404 page */}
              <Route path="*" element={<NotFound />} />
            </Route>
          </Routes>
        </AnimatePresence>
      </Suspense>

      {/* Render product modal overlay if navigating with a backgroundLocation state */}
      {state?.backgroundLocation && (
        <Suspense fallback={null}>
          <Routes>
            <Route path="product/:slug" element={<ProductModalRoute />} />
          </Routes>
        </Suspense>
      )}
    </>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <AppContent />
    </BrowserRouter>
  );
}
