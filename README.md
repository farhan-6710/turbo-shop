# Turbo Shop

Storefront for a turbocharger rebuild and parts shop. Browse turbochargers by vehicle make, open a product, pick the left or right part, add it to the cart, switch between USD and CAD, and call or fill in the contact form to buy. Light and dark themes.

This repo is a single Next.js app. There is no `server/` package and no database.

| Package | Role | Dev URL |
| --- | --- | --- |
| `.` | Next.js App Router UI | `http://localhost:3000` |

## Stack

Next.js 15 (App Router, Turbopack dev), React 19, TypeScript 5 (strict), Tailwind CSS 3, shadcn/ui (new-york, Radix), Framer Motion 12, Embla Carousel 8, Zustand 5, `next-themes`, `sonner`, `lucide-react` and `react-icons`. Fonts: Alegreya (headings), Merriweather (paragraphs) and Barlow (UI labels) via `next/font/google`.

No env vars. The only API route (`/api/tabsData`) returns static data. Cart and currency persist in `localStorage`.

Brand copy (name, tagline, contact, social links, logos) lives in `brandManifest.json` and is read through `src/constants/brand.ts`.

## Layout

```
brandManifest.json      Brand copy, contact, logos (single source)
docs/                   PRD, ARCHITECTURE, DESIGN, RULES, TASKS, MEMORY
src/
  app/                  Routes, layout, globals.css, api/tabsData
  components/           Feature folders + ui/ (shadcn)
  constants/            brand.ts, images.ts
  data/                 Static product data per vehicle make
  lib/                  TransitionLink, usePreLoaderAnimation, productTypes, utils
  store/                useCartStore, useCurrencyStore
public/
  brand/                Logos and favicon image
  hero/                 Hero turbo image
  about/                About section image
  products/             Product photos and placeholders
  payments/             Payment method images
  patterns/             Background SVGs (tyre print)
```

Alias: `@/*` → `src/*`.

**Routes:** `/` home, `/universal-products`, `/about`, `/contact-us`, `/my-cart`, and for each make (`audi`, `bmw`, `cadillac`, `chevrolet`, `fiat`, `ford`, `gmc`, `lincoln`, `mini`, `subaru`, `tiguan`, `volkswagen`) a listing at `/<make>-products` and a detail page at `/<make>-products/[id]`.

## Setup

Requires Node 20+ and npm. No `.env` file.

```sh
npm install
npm run dev
```

## Scripts

`dev`, `build`, `start`, `lint`. Typecheck (no script): `npx tsc --noEmit`. No tests.

## Docs

[CLAUDE.md](CLAUDE.md) (working rules) and [docs/](docs/): PRD, ARCHITECTURE, DESIGN, RULES, TASKS, MEMORY.

## Deploy

| Piece | Platform | URL |
| --- | --- | --- |
| App | Vercel (GitHub `farhan-6710/turbo-shop`) | Not recorded yet, see [docs/TASKS.md](docs/TASKS.md) |
