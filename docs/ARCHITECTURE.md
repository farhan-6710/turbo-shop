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
| `src/app/layout.tsx` | Fonts, `metadata` / `viewport` from `lib/seo.ts`, store JSON-LD, `ThemeProvider` (dark default) |
| `src/app/favicon.ico`, `icon.png`, `apple-icon.png` | Icon set (Next file convention) |
| `src/app/robots.ts`, `sitemap.ts` | `robots.txt` (blocks `/api/`, `/my-cart`), `sitemap.xml` (home, info pages, 12 make listings) |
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
| `src/lib/` | `seo.ts` (root metadata, viewport, JSON-LD, `siteUrl`), `TransitionLink`, `usePreLoaderAnimation`, `productTypes.ts`, `utils.ts` (`cn`) |
| `scripts/share-card/` | `card.html`, `icon.html`, `render.sh`: headless Chrome renders the share card and icons (`npm run share-card`) |
| `src/store/` | `useCartStore`, `useCurrencyStore` |
| `public/` | `brand/`, `hero/`, `about/`, `products/`, `payments/`, `patterns/` |

Alias: `@/*` maps to `src/*`.

## State

- `useCartStore`: `cart` of `{ product, part: "left" | "right", quantity }`, with add, remove, increase, decrease and lookup helpers. Writes the whole cart to `localStorage["cart"]` on every change and reads it on load.
- `useCurrencyStore`: `currency` (`"USD"` | `"CAD"`), saved in `localStorage["currency"]`.
- Theme: `next-themes`, `attribute="class"`, default `dark`.

## Data

Products are static arrays typed by `src/lib/productTypes.ts`, one file per make. Most product images still point to `/products/turbo-placeholder.png`. Popular products have their own photos in `public/products/`.

## SEO and sharing

| Piece | Source |
| --- | --- |
| Title, description, keywords, locale, theme colour | `brand.seo` in the manifest → `src/lib/seo.ts` |
| Share image (WhatsApp, LinkedIn, X) | `public/brand/share-card.jpg`, 1200×630, ~80 KB JPG; declared in `brand.seo.image` with alt, size and type |
| `metadataBase`, canonical, `og:url` | `siteUrl` in `lib/seo.ts`: Vercel's `VERCEL_PROJECT_PRODUCTION_URL` when set, else `brand.siteUrl` |
| Icons | `src/app/favicon.ico` (16/32/48), `icon.png` (512), `apple-icon.png` (180) |
| Structured data | `AutoPartsStore` JSON-LD in `layout.tsx` |

Regenerate the card and icons after changing the tagline, phone, logo or hero image: `npm run share-card` (needs Google Chrome, Python Pillow and network for Google Fonts). WhatsApp caches previews per URL; add `?v=2` to force a refetch.

## Config

`next.config.ts` is empty. No project env vars; `lib/seo.ts` reads Vercel's built-in `VERCEL_PROJECT_PRODUCTION_URL` only. `.env*` is git-ignored.

## Deploy

Vercel from GitHub `farhan-6710/turbo-shop` (`main`). Default Next.js build.
