# Turbo Shop

Storefront for a turbocharger rebuild and parts shop. Browse turbochargers by vehicle make, open a product, pick the left or right part, add it to the cart, switch between USD and CAD, and call or fill in the contact form to buy. Light and dark themes.

This repo is a single Next.js app: pages plus route handlers, backed by Neon Postgres and Neon Auth. See [docs/DATABASE.md](docs/DATABASE.md).

| Package | Role | Dev URL |
| --- | --- | --- |
| `.` | Next.js App Router UI | `http://localhost:3000` |

## Stack

Next.js 16 (App Router, Turbopack), Neon Postgres + Drizzle ORM, Neon Auth (email and password), Zod, React 19, TypeScript 5 (strict), Tailwind CSS 3, shadcn/ui (new-york, Radix, `cmdk`) for every dialog, menu, select, popover and toast, Framer Motion 12, Embla Carousel 8, Zustand 5, `next-themes`, `sonner`, `lucide-react` and `react-icons`. Fonts: Alegreya (headings) and Merriweather (all other text) via `next/font/google`.

The catalogue (makes, products, prices), signed-in carts and contact enquiries live in Neon. Guest carts and the currency persist in `localStorage`. Skeletons use `@aejkatappaja/phantom-ui`.

Brand copy (name, tagline, contact, social links, logos) lives in `brandManifest.json` and is read through `src/constants/brand.ts`.

## Layout

```
brandManifest.json      Brand copy, contact, logos (single source)
docs/                   PRD, ARCHITECTURE, DESIGN, RULES, TASKS, MEMORY
src/
  app/                  Routes ([makeSlug] for every make), layout, error and not-found pages, api/
  components/           Feature folders, product/ (shared product card and cart UI), ui/ (shadcn)
  constants/            brand.ts, images.ts, navigation.ts
  data/                 Static copy (FAQ, reviews, facts, universal parts)
  db/                   Drizzle schema, client, catalogue seed
  server/               Repositories (catalog, cart, enquiries), env, http helpers
  services/             Browser API calls (cart)
  lib/                  pricing, cartTotals, catalogTypes, seo, auth, dto, TransitionLink, utils
  store/                useCartStore, useCurrencyStore
scripts/share-card/     HTML templates + render.sh for the share card and icons
public/
  brand/                Logos and the 1200×630 share card
  hero/                 Hero turbo image
  about/                About section image
  products/             Product photos and placeholders
  payments/             Payment method images
  patterns/             Background SVGs (tyre print)
```

Alias: `@/*` → `src/*`.

**Routes:** `/` home, `/universal-products`, `/about`, `/contact-us`, `/my-cart`, `/auth`, and for each make in the database a listing at `/<make>-products` and a detail page at `/<make>-products/[id]` (one dynamic `[makeSlug]` route).

## Setup

Requires Node 20+ and npm. Copy `.env.example` to `.env.local` and fill in the Neon values, then `npm run db:migrate` and `npm run db:seed`.

```sh
npm install
npm run dev
```

## Scripts

`dev`, `build`, `start`, `lint` (`eslint .`), `db:generate`, `db:migrate`, `db:seed`, `db:studio`, `share-card` (renders `public/brand/share-card.jpg` and the icon set). Typecheck (no script): `npx tsc --noEmit`. No tests.

## Docs

[CLAUDE.md](CLAUDE.md) (working rules) and [docs/](docs/): PRD, ARCHITECTURE, DESIGN, RULES, TASKS, MEMORY.

## Deploy

| Piece | Platform | URL |
| --- | --- | --- |
| App | Vercel (GitHub `farhan-6710/turbo-shop`) | Not recorded yet, see [docs/TASKS.md](docs/TASKS.md) |
