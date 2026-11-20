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
| shadcn/ui | new-york style (CLI 2.3.0, Tailwind 3): `alert-dialog`, `badge`, `button`, `checkbox`, `command` (cmdk), `dialog`, `dropdown-menu`, `input`, `popover`, `select`, `separator`, `sheet`, `skeleton`, `sonner`, `toggle`, `toggle-group`, `tooltip`; `tailwindcss-animate` |
| framer-motion | 12 |
| embla-carousel-react | 8 |
| zustand | 5 |
| next-themes | 0.4 |
| sonner | 1 (one `<Toaster>` in `layout.tsx`, shadcn wrapper) |
| Icons | `lucide-react`, `react-icons`, `@radix-ui/react-icons` |
| Fonts | Alegreya (headings), Merriweather (paragraphs), Barlow (UI) via `next/font/google` |
| Lint | ESLint 9 + `eslint-config-next` |

## Folders

| Path | Purpose |
| --- | --- |
| `brandManifest.json` | Brand copy, contact, social, logo paths. The single source |
| `src/app/layout.tsx` | Fonts, `metadata` / `viewport` from `lib/seo.ts`, store JSON-LD, `ThemeProvider` (dark default) |
| `src/app/robots.ts`, `sitemap.ts` | `robots.txt` (blocks `/api/`, `/my-cart`), `sitemap.xml` (home, info pages, 12 make listings) |
| `src/app/page.tsx` | Home: header, hero, popular products, contact, footer |
| `src/app/<make>-products/` | Listing `page.tsx` and `[id]/page.tsx` per make (12 makes) |
| `src/app/universal-products/`, `about/`, `contact-us/`, `my-cart/` | Other pages |
| `src/app/api/tabsData/route.ts` | `GET` returns the universal products tabs |
| `src/components/header/` | `HeaderTop`, `Header`, `MobileMenu` (shadcn `Sheet`), `CartButton`, `CurrencySelect` (shadcn `Select`), `ModeToggle` (View Transitions circular reveal) |
| `src/components/hero/` | `HeroSection`, `HeroHeading`, `HeroVisual`, `HeroBackdrop`, `HeroSpinBadge`, `HeroTrustBadge` |
| `src/components/popular-products/` | `PopularProductsSection`: Embla carousel of shared `ProductCard`s |
| `src/components/products-listing/` | Make page below the hero: `BreadcrumbSection` (the page hero), `ProductsSection` (composes the rest), `ListingIntro` (live stats), `ListingToolbar` + `CategoryFilter` + `ActiveFilters`, `useProductFilters` (search, model, year, sort), `ProductGrid`, `CartridgeFacts`, `OtherMakes`, `QuoteCta` |
| `src/components/product/` | Shared product UI: `ProductCard`, `QuickViewDialog`, `PartOptions` (all buyable parts), `PriceTag`, `AddToCartButton` (toast + undo) |
| `src/components/product-details/` | Detail page (`PartOptions` for prices and cart) and `SpecialCarousel` (uses `extension/Carousel`) |
| `src/components/myCartSection/` | Cart items, `ConfirmRemoveDialog` (shadcn `AlertDialog`), quantity, coupon, summary, payments |
| `src/components/contact-us/` | `ContactUsSection` (home and `/contact-us`), `FormComponent` (shadcn fields), `StatGauge` |
| `src/components/footer/` | `Footer`, `SocialLinks` (also in the top bar) |
| `src/components/universal-products/`, `about/`, `extras/` | Remaining sections; `extras/` holds `SelectVehicleMake` (shadcn `Dialog` + `Command` make picker), `ShippingFeeToast` (fires a Sonner toast), `ScrollToTop`, `ThemeProvider` |
| `src/components/ui/` | shadcn primitives |
| `src/constants/` | `brand.ts`, `images.ts`, `navigation.ts` (`NAV_LINKS`) |
| `src/data/products-data/` | `<make>ProductsData.ts`, `PopularProducts.ts` |
| `src/data/vehicleMakes.ts` | `VEHICLE_MAKES` (slug, name, path, products) for the make picker, "Shop another make" and the sitemap; `productPath()` |
| `src/data/cartridgeFacts.ts` | Facts strip copy, taken from `commonDescription` |
| `src/data/commonDescription.ts` | Description text shared by products |
| `src/lib/` | `seo.ts` (root metadata, viewport, JSON-LD, `siteUrl`), `pricing.ts` (`getPartOffers`, `parsePrice`, `lowestPrice`, `bestDiscount`), `TransitionLink` + `useTransitionNavigate`, `usePreLoaderAnimation`, `productTypes.ts`, `utils.ts` (`cn`) |
| `scripts/share-card/` | `card.html` + `render.sh` (headless Chrome → share card), `icons.py` (Pillow → favicons from the logo mark); `npm run share-card` runs both |
| `src/store/` | `useCartStore`, `useCurrencyStore` |
| `public/` | `brand/`, `hero/`, `about/`, `products/`, `payments/`, `patterns/` |

Alias: `@/*` maps to `src/*`.

## State

- `useCartStore`: `cart` of `{ product, part: "left" | "right", quantity }`, with add, remove, increase, decrease and lookup helpers. Writes the whole cart to `localStorage["cart"]` on every change and reads it on load.
- `useCurrencyStore`: `currency` (`"USD"` | `"CAD"`), saved in `localStorage["currency"]`.
- Theme: `next-themes`, `attribute="class"`, default `dark`.

## Data

Products are static arrays typed by `src/lib/productTypes.ts`, one file per make. Prices are strings (`"$452.00 USD"`); `lib/pricing.ts` parses them and turns a product into one or two `PartOffer`s (left/right, or a single cartridge when the right price is empty). All USD prices in the data are currently $452, so price sorting only reorders in CAD. Most product images still point to `/products/turbo-placeholder.png`. Popular products have their own photos in `public/products/`.

## SEO and sharing

| Piece | Source |
| --- | --- |
| Title, description, keywords, locale, theme colour | `brand.seo` in the manifest → `src/lib/seo.ts` |
| Share image (WhatsApp, LinkedIn, X) | `public/brand/share-card.jpg`, 1200×630, ~80 KB JPG; declared in `brand.seo.image` with alt, size and type |
| `metadataBase`, canonical, `og:url` | `siteUrl` in `lib/seo.ts`: Vercel's `VERCEL_PROJECT_PRODUCTION_URL` when set, else `brand.siteUrl` |
| Icons | `public/brand/favicon-light.png` / `favicon-dark.png` (192px, logo mark, picked by `prefers-color-scheme`), `public/brand/apple-icon.png` (180, mark on charcoal), `public/favicon.ico` (16/32/48 fallback). Declared in `metadata.icons` from `brand.logo.favicon` / `brand.logo.appleTouch` |
| Structured data | `AutoPartsStore` JSON-LD in `layout.tsx` |

Regenerate the card and icons after changing the tagline, phone, logo or hero image: `npm run share-card` (needs Google Chrome, Python Pillow and network for Google Fonts). `icons.py` alone: `python3 scripts/share-card/icons.py`. WhatsApp caches previews per URL; add `?v=2` to force a refetch.

## Config

`.claude/launch.json` starts a preview dev server on port 3006.

`next.config.ts` is empty. No project env vars; `lib/seo.ts` reads Vercel's built-in `VERCEL_PROJECT_PRODUCTION_URL` only. `.env*` is git-ignored.

## Deploy

Vercel from GitHub `farhan-6710/turbo-shop` (`main`). Default Next.js build.
