# Turbo Shop

Storefront for a turbocharger rebuild and parts shop: home page, products per vehicle make, product details, universal products, cart, about and contact. One Next.js app (App Router). No database and no environment variables; product data is static TypeScript in `src/data/`, and the cart and currency are saved in `localStorage`.

This is the only `CLAUDE.md`. It loads the docs below. When docs conflict, [docs/RULES.md](./docs/RULES.md) wins.

@docs/RULES.md
@docs/PRD.md
@docs/ARCHITECTURE.md
@docs/DESIGN.md
@docs/TASKS.md
@docs/MEMORY.md

## Key directories

| Path | Holds |
| --- | --- |
| `brandManifest.json` | Brand copy, contact, social links, logo paths (repo root) |
| `src/app/` | Routes: `/`, `/about`, `/contact-us`, `/my-cart`, `/universal-products`, `/<make>-products` and `/<make>-products/[id]`; `api/tabsData` |
| `src/components/` | Feature folders (`header/`, `hero/`, `footer/`, `products-listing/`, `product/`, `product-details/`, `myCartSection/`, …) and `ui/` (shadcn: all dialogs, menus, selects, popovers, toasts) |
| `src/constants/` | `brand.ts` (reads the manifest), `images.ts` (static image paths), `navigation.ts` |
| `src/data/` | Product data per make, `vehicleMakes.ts` (make registry), popular products, shared description |
| `src/store/` | Zustand stores: cart, currency |
| `src/lib/` | `seo.ts` (metadata, JSON-LD), `pricing.ts` (price parsing, part offers), `TransitionLink`, `usePreLoaderAnimation`, `productTypes`, `cn()` |
| `scripts/share-card/` | Share card and icon templates, `render.sh` |
| `public/` | Images, one folder per section: `brand/`, `hero/`, `about/`, `products/`, `payments/`, `patterns/` |

## Brand

Brand copy (name, domain, tagline, descriptions, services, hero highlight word, trust figures, badge ring text, SEO title, description, keywords, share image, site URL, logo paths, phone, email, social links) comes only from `brandManifest.json`. Code reads it through `@/constants/brand` (`brand`, `telHref`, `mailtoHref`). Never type the shop name, phone, email or a social URL into a component. Nothing is generated from the manifest: edit the JSON and rebuild. Colours stay in `tailwind.config.ts`; image paths in `src/constants/images.ts`.

## Conventions

- Components `PascalCase.tsx` in a feature folder; shadcn files `kebab-case.tsx` in `components/ui/`; stores `use*Store.ts`. Import with `@/` (maps to `src/`).
- New images go in the `public/` subfolder of the section that shows them, and their path goes in `src/constants/images.ts` (logos: the manifest).
- `"use client"` only where state, effects or browser APIs are needed.
- Prefer editing an existing file. No new formatters, env vars or backend unless asked.
- Conventional commit messages (`feat:`, `fix:`, `docs:` …). Never commit `.env*`.

## Commands

Package manager: npm (`package-lock.json`). Run from the repo root.

```bash
npm install
npm run dev
npm run lint
npx tsc --noEmit
npm run build
npm run share-card   # re-render share card + favicons after tagline, phone, logo or hero image changes
```

There is no test suite. Do not run `npm run build` while `npm run dev` is running: both write `.next/`.

## Before you finish

- `npm run lint`, `npx tsc --noEmit` and `npm run build` pass.
- `git grep -n "403-993\|turboshopcanada\|Turboshoptf" -- src` returns nothing.
- Check changed screens in light and dark, at phone and desktop widths. Update [docs/TASKS.md](./docs/TASKS.md) and [docs/MEMORY.md](./docs/MEMORY.md) when work lands.

## Docs

| Doc | Covers |
| --- | --- |
| [docs/PRD.md](./docs/PRD.md) | Product and scope |
| [docs/ARCHITECTURE.md](./docs/ARCHITECTURE.md) | Stack, folders, state, data, deploy |
| [docs/DESIGN.md](./docs/DESIGN.md) | Typography, colours, layout, motion, screens |
| [docs/RULES.md](./docs/RULES.md) | Non-negotiables and conventions |
| [docs/TASKS.md](./docs/TASKS.md), [docs/MEMORY.md](./docs/MEMORY.md) | Work done and open, durable facts |
