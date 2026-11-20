# Architecture — Turbo Shop

One Next.js app (App Router). No database, no auth, no environment variables.

```text
Page (client component) → feature components → static data in src/data/ + brandManifest.json
Cart / currency UI → Zustand store → localStorage ("cart", "currency")
UniversalProducts → fetch /api/tabsData → static JSON from the route handler
Navigation → TransitionLink → body.page-transition (500 ms fade) → router.push
```

## Stack

| Piece | Version (package.json) |
| --- | --- |
| Next.js | 15.1 (Turbopack in dev) |
| React / React DOM | 19 |
| TypeScript | 5, `strict` |
| Tailwind CSS | 3.4 (`tailwind.config.ts`, `darkMode: "class"`) |
| shadcn/ui | new-york style; `button`, `select`, `skeleton` (Radix) |
| framer-motion | 12 |
| embla-carousel-react | 8 |
| zustand | 5 |
| next-themes | 0.4 |
| sonner | 1 |
| Icons | `lucide-react`, `react-icons`, `@radix-ui/react-icons` |
| Fonts | Alegreya (headings), Merriweather (paragraphs), Barlow (UI) via `next/font/google` |
| Lint | ESLint 9 + `eslint-config-next` |

## Folders

| Path | Purpose |
| --- | --- |
| `brandManifest.json` | Brand copy, contact, social, logo paths. The single source |
| `src/app/layout.tsx` | Font, metadata from the manifest, `ThemeProvider` (dark default) |
| `src/app/page.tsx` | Home: header, hero, popular products, contact, footer |
| `src/app/<make>-products/` | Listing `page.tsx` and `[id]/page.tsx` per make (12 makes) |
| `src/app/universal-products/`, `about/`, `contact-us/`, `my-cart/` | Other pages |
| `src/app/api/tabsData/route.ts` | `GET` returns the universal products tabs |
| `src/components/header/` | `HeaderTop`, `Header`, `MobileMenu`, `CartButton`, `CustomDropdown` (currency), `ModeToggle` |
| `src/components/hero/` | `HeroSection`, `HeroHeading`, `HeroVisual`, `HeroBackdrop`, `HeroSpinBadge`, `HeroTrustBadge` |
| `src/components/popular-products/` | Home carousel |
| `src/components/products-listing/` | Breadcrumb, search, filters, list, pricing |
| `src/components/product-details/` | Detail page and `SpecialCarousel` (uses `extension/Carousel`) |
| `src/components/myCartSection/` | Cart items, quantity, coupon, summary, payments |
| `src/components/universal-products/`, `about/`, `contact-us/`, `footer/`, `extras/` | Remaining sections; `extras/` holds `SelectVehicleMake`, `ShippingFeeToast`, `ScrollToTop`, `NotificationPopup`, `ThemeProvider` |
| `src/components/ui/` | shadcn primitives |
| `src/constants/` | `brand.ts`, `images.ts` |
| `src/data/products-data/` | `<make>ProductsData.ts`, `PopularProducts.ts` |
| `src/data/commonDescription.ts` | Description text shared by products |
| `src/lib/` | `TransitionLink`, `usePreLoaderAnimation`, `productTypes.ts`, `utils.ts` (`cn`) |
| `src/store/` | `useCartStore`, `useCurrencyStore` |
| `public/` | `brand/`, `hero/`, `about/`, `products/`, `payments/`, `patterns/` |

Alias: `@/*` maps to `src/*`.

## State

- `useCartStore`: `cart` of `{ product, part: "left" | "right", quantity }`, with add, remove, increase, decrease and lookup helpers. Writes the whole cart to `localStorage["cart"]` on every change and reads it on load.
- `useCurrencyStore`: `currency` (`"USD"` | `"CAD"`), saved in `localStorage["currency"]`.
- Theme: `next-themes`, `attribute="class"`, default `dark`.

## Data

Products are static arrays typed by `src/lib/productTypes.ts`, one file per make. Most product images still point to `/products/turbo-placeholder.png`. Popular products have their own photos in `public/products/`.

## Config

`next.config.ts` is empty. No env vars. `.env*` is git-ignored.

## Deploy

Vercel from GitHub `farhan-6710/turbo-shop` (`main`). Default Next.js build.
