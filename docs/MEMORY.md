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
- Favicons come from the logo mark, not a drawn monogram: a glowing "T" was tried and was hard to read at tab size. Light and dark variants switch with `prefers-color-scheme`. Once `metadata.icons` is set, Next drops file-convention icons (`app/apple-icon.png`), so every icon is declared in `lib/seo.ts`.
- shadcn/ui is installed with CLI `shadcn@2.3.0` (Tailwind 3). The CLI asks about React 19 peer deps; pipe a newline to pick `--force`. It may pick bun because of `bun.lock`; move `bun.lock` aside while it runs to keep npm.
- `colors.primary` in `tailwind.config.ts` is `{ DEFAULT, foreground }` for shadcn. `theme("colors.primary")` in CSS then fails silently and drops the whole rule (it hid `.text-glow` once); use `theme("colors.primary.DEFAULT")`.
- `HeroBackdrop` rounds its SVG coordinates to 2 decimals: server and client `Math.cos` differ in the last digits and caused a hydration error once it rendered server-side in the make-page CTA.
- `TransitionLink` now honours `className` (it used to drop it) and `useTransitionNavigate()` gives the same fade for programmatic navigation (make picker, toasts).
- Make pages list only makes that have pages (`VEHICLE_MAKES`); the old picker linked to 8 makes with no page.
- `body` sets `text-foreground`; before that, text without an explicit colour rendered black in dark mode.
- The theme toggle sets the `dark`/`light` class itself before `setTheme`, inside `document.startViewTransition`, so the snapshot shows the new theme. During the transition the browser routes clicks to `<html>`, so a capturing `pointerdown` listener keeps the toggle clickable.
- The 3D button classes are `.btn-3d-*`, not `.btn-primary`: that name was the old clip-path CTA class (now removed). Button's base uses `transition` (not `transition-colors`) so the lift animates.
- The owner dislikes low-opacity orange backgrounds and orange card outlines; keep orange to text, icons and solid fills.
- Upgraded to Next 16 for Neon Auth: `@neondatabase/auth/next` requires Next ≥ 16. `next lint` is gone (`eslint .`, flat config); the React Compiler lint rules forbid `setState` in effects, hence `useMounted` (`useSyncExternalStore`).
- Drizzle sees `neon_auth.user` only as an FK target. `drizzle-kit generate` emitted a `CREATE TABLE neon_auth.user`; it was removed from `0000`. Check every new migration for statements touching `neon_auth`.
- Products stay static; the database stores user-created data only. `product_key` (`<make>-<id>`, `universal-<id>`) is checked against the catalogue in the API (`productExists`).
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
