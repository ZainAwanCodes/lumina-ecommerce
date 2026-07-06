
## Direction

Build the **Soft Glass Minimalism** direction from the previews — bright cream canvas, animated indigo→pink gradient blobs, floating glassmorphism navbar pill, glass product cards with animated glow halo on hover. This best matches "bright, minimal, aesthetic, unique, heavy card animation."

## Note on stack

The prompt asks for Next.js App Router; this project is **TanStack Start** (React 19 + TS + Tailwind v4 + Vite). All other libraries you listed work identically here: Framer Motion, Formik + Yup, shadcn/ui, Radix, Lucide, Sonner, Zustand, localStorage. I'll proceed on TanStack Start — no functional difference for a frontend-only build. Say the word if you'd rather start over on Next.js.

## Scope (single-page e-commerce)

- Sticky floating glass navbar (logo, nav links, animated search that expands on focus, cart w/ badge, profile)
- Hero: gradient headline, pastel gradient blob background, primary + secondary CTA, "New collection" pulse pill
- Filter/sort bar: animated pill category filters, sort dropdown, live search
- Product grid of premium animated cards
- Product detail modal (Framer Motion scale + backdrop blur)
- Floating "+" Add Product FAB (bottom-right, pulsing glow)
- Add Product modal with Formik + Yup validated form
- Footer
- Sonner toasts for add-to-cart, favorite, product created
- Fully responsive (mobile / tablet / desktop)

## The product card (visual centerpiece)

Each card gets the full animation treatment:
- Glass surface with animated gradient halo behind it (opacity 0 → 1 on hover)
- 3D tilt following mouse position (Framer Motion `useMotionValue` + `useTransform`)
- Mouse-follow radial glow inside the card
- Image zoom on hover
- Favorite heart with pop + fill animation
- "Add to Cart" button morphs from muted → gradient on hover with arrow icon slide-in
- Stagger entrance on scroll (Framer Motion `whileInView`)
- Category badge, price, rating stars, stock indicator

## Add Product form (Formik + Yup)

Fields: name, category, price, stock, image URL, rating (1–5), description, brand, discount.
Yup rules: required fields, name 2–60 chars, price > 0, stock ≥ 0, rating 1–5, valid URL, description 10–300 chars.
UX: floating labels, focus glow, animated inline error messages, shake animation on invalid submit, loading state on submit button, success toast, modal closes, new product prepends to grid, persists to localStorage.

## State & persistence

- Zustand store: `products`, `favorites`, `cart`, `filters` (category, search, sort)
- Seed with ~8 demo products on first load
- Persist `products`, `favorites`, `cart` to localStorage (Zustand `persist` middleware)
- Newest product first; sort options: newest, oldest, price ↑, price ↓, A–Z

## Design tokens (locked from the chosen direction)

Added to `src/styles.css` under `@theme`:
- `--color-brand-bg: #FDFCFB` (canvas)
- `--color-brand-primary: #6366F1` (indigo)
- `--color-brand-secondary: #EC4899` (pink)
- Pastel accents: sky-400/10, lavender, mint tints for card halos
- Font: Plus Jakarta Sans (loaded via `<link>` in `__root.tsx` head)
- Rounded radii: `--radius: 1.5rem` for cards, full for pills
- Soft shadows: `0 8px 32px rgba(31,38,135,0.04)` for glass surfaces

## File plan

```text
src/
  routes/
    __root.tsx                  # add font <link>, real title/description/og
    index.tsx                   # replace placeholder; compose the page
  components/
    Navbar.tsx
    Hero.tsx
    FiltersBar.tsx
    ProductGrid.tsx
    ProductCard.tsx             # tilt + glow + gradient halo
    ProductModal.tsx            # detail view
    AddProductFab.tsx
    AddProductModal.tsx         # Formik + Yup
    Footer.tsx
    AnimatedBackground.tsx      # gradient blobs
  store/
    useStore.ts                 # Zustand w/ persist
  lib/
    seedProducts.ts
    validation.ts               # Yup schemas
  types/
    product.ts
```

## Dependencies to add

`framer-motion`, `zustand`, `formik`, `yup`, `sonner` (Lucide + shadcn already installed).

## Verification

After build, load `/` in Playwright at desktop + mobile viewport, screenshot hero, card hover state, product modal, add-product modal, and confirm localStorage persistence across a reload.
