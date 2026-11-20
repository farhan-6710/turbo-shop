# Memory — Turbo Shop

Short durable facts. Work left: [TASKS.md](./TASKS.md).

## Decisions

- Brand copy, contact and social links live in `brandManifest.json`; colours in `tailwind.config.ts`; image paths in `src/constants/images.ts`.
- `public/` is grouped by section. The old `hero-img.png` was the product placeholder everywhere, so it now lives at `public/products/turbo-placeholder.png`; the hero uses `public/hero/turbo-img.png` (transparent PNG, trimmed to its content).
- Hero `min-h-hero` is `calc(100svh - 9.25rem)`: 9.25rem is the top bar (48px) plus the header at `xl` (99px). If either header changes height, update the value in `tailwind.config.ts`.
- Fonts: Alegreya (`font-display`, all `h1`–`h4`), Merriweather (`font-serif`, all `p`), both applied in `globals.css` `@layer base`; Barlow (`font-sans`) stays the body default for nav, buttons and prices. Saira Condensed and Chakra Petch were tried and dropped.
- Hero trust figures, the badge ring text and the glowing heading word live in the manifest (`trust`, `badgeRing`, `taglineHighlight`). The figures are placeholders until the owner confirms them.
- Share card is a static JPG in `public/brand/` declared in metadata, not the `opengraph-image` file convention: the dev server ignored a new `opengraph-image.alt.txt` until restart, and explicit metadata keeps alt, size and type deterministic. Keep it under ~300 KB for WhatsApp.
- `siteUrl` prefers Vercel's `VERCEL_PROJECT_PRODUCTION_URL`, so previews and canonicals use the real production domain without config; `brand.siteUrl` (`https://turboshop.ca`) is the local and non-Vercel fallback.
- Dark is the default theme.
- Cart and currency use hand-written `localStorage` writes, not zustand `persist`. Keys: `cart`, `currency`.
- Delivery charge in the order summary: USD 5, CAD 8 (no exchange rate applied to prices).
- Product detail pages have a left and a right part; the cart key is product + part.

## Ops

- Repo: GitHub `farhan-6710/turbo-shop`, deployed on Vercel. Live URL not recorded yet.
- `npm run build` and `npm run dev` share `.next/`; stop dev before building.
