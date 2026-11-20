# Memory — Turbo Shop

Short durable facts. Work left: [TASKS.md](./TASKS.md).

## Decisions

- Brand copy, contact and social links live in `brandManifest.json`; colours in `tailwind.config.ts`; image paths in `src/constants/images.ts`.
- `public/` is grouped by section. The old `hero-img.png` was the product placeholder everywhere, so it now lives at `public/products/turbo-placeholder.png`; the hero uses `public/hero/turbo-img.png` (transparent PNG, trimmed to its content).
- Hero `min-h-hero` is `calc(100svh - 9.25rem)`: 9.25rem is the top bar (48px) plus the header at `xl` (99px). If either header changes height, update the value in `tailwind.config.ts`.
- Fonts: Alegreya (`font-display`, all `h1`–`h4`) and Merriweather for everything else (`font-sans` and `font-serif` both map to it). Barlow, Saira Condensed and Chakra Petch were tried and dropped.
- Hero trust figures, the badge ring text and the glowing heading word live in the manifest (`trust`, `badgeRing`, `taglineHighlight`). The figures are placeholders until the owner confirms them.
- Share card is a static JPG in `public/brand/` declared in metadata, not the `opengraph-image` file convention: the dev server ignored a new `opengraph-image.alt.txt` until restart, and explicit metadata keeps alt, size and type deterministic. Keep it under ~300 KB for WhatsApp.
- `siteUrl` prefers Vercel's `VERCEL_PROJECT_PRODUCTION_URL`, so previews and canonicals use the real production domain without config; `brand.siteUrl` (`https://turboshop.ca`) is the local and non-Vercel fallback.
- Favicons come from the logo mark with its drop shadow stripped (`strip_shadow` in `icons.py`: dark semi-transparent and faint pixels cleared), so the tab icon has no halo, like the portfolio's. Not a drawn monogram: a glowing "T" was tried and was hard to read at tab size. Light and dark variants switch with `prefers-color-scheme`. Once `metadata.icons` is set, Next drops file-convention icons (`app/apple-icon.png`), so every icon is declared in `lib/seo.ts`.
- shadcn/ui is installed with CLI `shadcn@2.3.0` (Tailwind 3). The CLI asks about React 19 peer deps; pipe a newline to pick `--force`. It may pick bun because of `bun.lock`; move `bun.lock` aside while it runs to keep npm.
- `colors.primary` in `tailwind.config.ts` is `{ DEFAULT, foreground }` for shadcn. `theme("colors.primary")` in CSS then fails silently and drops the whole rule (it hid `.text-glow` once); use `theme("colors.primary.DEFAULT")`.
- `HeroBackdrop` rounds its SVG coordinates to 2 decimals: server and client `Math.cos` differ in the last digits and caused a hydration error once it rendered server-side in the make-page CTA.
- `TransitionLink` now honours `className` (it used to drop it) and `useTransitionNavigate()` gives the same fade for programmatic navigation (make picker, toasts).
- Make pages list only makes that have pages (`VEHICLE_MAKES`); the old picker linked to 8 makes with no page.
- Most sections clip with `overflow-hidden`, so overflow on narrow screens hides content instead of adding a scrollbar. To audit, look for elements whose right edge passes the viewport, not for `scrollWidth`. Long emails in grid children were the cause at 310px (grid items default to `min-width: auto`).
- `body` sets `text-foreground`; before that, text without an explicit colour rendered black in dark mode.
- The theme toggle sets the `dark`/`light` class itself before `setTheme`, inside `document.startViewTransition`, so the snapshot shows the new theme. During the transition the browser routes clicks to `<html>`, so a capturing `pointerdown` listener keeps the toggle clickable.
- `TransitionLink` always adds `hover:text-primary`; inside `Button asChild` that made orange text on the orange button. The `.btn-3d-*` classes pin their text colour on hover with `!important` (utilities beat the components layer), so this holds for every button link.
- Framer-motion overrides `transform-origin` on SVG groups, so a rotated SVG needle spins around the wrong point. `FooterGauge` moves the needle's endpoint with motion values instead.
- After deleting routes, a running `next dev` can keep raising "Can't resolve './page.tsx'" for them; restart the dev server.
- The 3D button classes are `.btn-3d-*`, not `.btn-primary`: that name was the old clip-path CTA class (now removed). Button's base uses `transition` (not `transition-colors`) so the lift animates.
- The owner dislikes low-opacity orange backgrounds and orange card outlines; keep orange to text, icons and solid fills.
- Upgraded to Next 16 for Neon Auth: `@neondatabase/auth/next` requires Next ≥ 16. `next lint` is gone (`eslint .`, flat config); the React Compiler lint rules forbid `setState` in effects, hence `useMounted` (`useSyncExternalStore`).
- Drizzle sees `neon_auth.user` only as an FK target. `drizzle-kit generate` emitted a `CREATE TABLE neon_auth.user`; it was removed from `0000`. Check every new migration for statements touching `neon_auth`.
- Products live in Neon (`makes`, `products`, `product_prices` in cents); `src/db/seed/` holds the original static data and `npm run db:seed` upserts it. `product_key` (`<make>-<id>`, `universal-<id>`) is a FK from `cart_items` to `products.key`, and the API also checks it (`productKeyExists`).
- `loading.tsx` adds a Suspense boundary, so a dynamically rendered page that calls `notFound()` streams a 200. Both catalogue routes therefore prerender every make and product (`generateStaticParams`); unknown params then render on demand without streaming and return a real 404 (dev still shows 200).
- phantom-ui is a Lit web component that touches `window`: `Phantom` imports it in an effect, never at module level, and `phantom-ui:not(:defined)` is hidden until it loads so placeholder words never flash. Colours must be `hsl(var(--muted))` / `hsl(var(--card))` because our tokens are HSL triplets (DayFlow's are full colours).
- The root layout catches a `listMakes` failure and renders with no makes, so a database outage degrades navigation instead of failing every page.
- `/api/tabsData` used to return HTML strings that the page printed as text; it now returns structured parts from `src/data/universalParts.ts`.
- Guests' carts stay in `localStorage`. `CartSync` merges it into the account on sign-in (larger quantity wins) and clears the browser cart on sign-out.
- `NEON_AUTH_COOKIE_SECRET` was generated locally into `.env.local`; production needs its own.
- The shadcn CLI rewrites `tailwind.config.ts` when adding a component: once it turned `darkMode: "class"` into `["class", "class"]` (a `.class` selector), which silently broke every `dark:` style, and it drops comments. After any `shadcn add`, diff the config.
- Dark is the default theme.
- Cart and currency use hand-written `localStorage` writes, not zustand `persist`. Keys: `cart`, `currency`.
- Delivery charge in the order summary: USD 5, CAD 8 (no exchange rate applied to prices).
- Product detail pages have a left and a right part; the cart key is product + part.

## Ops

- Repo: GitHub `farhan-6710/turbo-shop`, deployed on Vercel. Live URL not recorded yet.
- `npm run build` and `npm run dev` share `.next/`; stop dev before building.
