# Tasks — Turbo Shop

`[x]` done · `[ ]` to do. Product: [PRD](./PRD.md) · Structure: [ARCHITECTURE](./ARCHITECTURE.md).

## Done

- [x] Responsive down to 310px: footer columns and contact tiles no longer widen past the screen (long email), make-picker tab icon-only on phones; audited every page at 310 and 360px
- [x] Footer showpiece: interactive boost gauge (sweeps on scroll, follows the cursor) over a glowing / outlined wordmark; service tiles animate on hover; currency chips removed from the bottom bar
- [x] Phone number removed from the desktop header; favicons without the logo's drop-shadow halo; 3D button links keep their text colour on hover
- [x] Catalogue in the database: `makes`, `products`, `product_prices` (FKs, indexes, checks, `updated_at` triggers), `cart_items.product_key` FK to `products.key`, idempotent `npm run db:seed`; one dynamic `[makeSlug]` route replaces the 24 make folders; every make and product prerendered with hourly revalidate and real 404s
- [x] Loading, empty and error states everywhere: phantom-ui skeletons (from DayFlow) for make, product, cart and universal pages; `EmptyState` / `ErrorState`; `error.tsx`, `not-found.tsx`, `global-error.tsx`; the layout survives a database outage
- [x] Cart redesigned: full-bleed line cards, 3D quantity stepper that locks while saving, summary with inline coupon validation (no `alert`), call-to-buy footer; account-cart load status with retry
- [x] Footer redesigned: services strip, all makes, specialist contact card, outlined watermark, richer copyright bar; orange hairline removed (default border)
- [x] Product card images full-bleed with a bottom border only; review and popular-product card shadows no longer clipped by the carousel
- [x] Universal products: tab content was printed as raw HTML; now structured data (`src/data/universalParts.ts`) with loading, empty and error states
- [x] Home: reviews carousel, FAQ accordion, cartridge facts and brand CTA added; about page gets reviews, FAQ and brand CTA; nav order Home, About, Universal, Contact
- [x] 3D styles on selects, vehicle-make tab, theme toggle, cart button and badge; neutral greys (no brownish `stone`)
- [x] Fullstack: Next 16, Neon Postgres + Drizzle (`cart_items`, `enquiries`, FKs to `neon_auth.user`, indexes, `updated_at` trigger), Zod DTOs, `/api/cart`, `/api/cart/merge`, `/api/enquiries`
- [x] Neon Auth: `/api/auth` handler, `/auth` sign in / sign up page (DayFlow layout), header account menu, cart sync on sign-in and sign-out
- [x] `useToast` (success / failure / pending) for every cart and enquiry change; `ConfirmationModal` before removing from the cart
- [x] Contact form saves enquiries with validation and inline errors

- [x] Next.js App Router app with Tailwind, shadcn/ui, light and dark themes
- [x] Home: top bar, sticky header, hero, popular products carousel, contact section, footer
- [x] Listing and detail pages for 12 vehicle makes, static product data per make
- [x] Product search and category filter on listing pages
- [x] Cart with left/right parts, quantity, coupon field, order summary, `localStorage` persistence
- [x] USD / CAD currency switch with persistence
- [x] Universal products tabs from `/api/tabsData`, tab animations
- [x] Page transitions, hero text animation, shipping fee toast, select-vehicle-make panel
- [x] Patched the React Server Components CVE (Next 15.1.11)
- [x] Brand manifest (`brandManifest.json`) wired into metadata, header, mobile menu, footer, contact, hero and cart
- [x] `public/` split into section folders (`brand/`, `hero/`, `about/`, `products/`, `payments/`, `patterns/`); paths in `src/constants/images.ts`; unused Next.js starter SVGs removed
- [x] Hero fills the first screen from `lg` up, 6:4 copy-to-image grid, larger heading, new turbo image
- [x] Footer "Contact us" link fixed (`/contact` → `/contact-us`)
- [x] Docs folder, `CLAUDE.md`, README
- [x] Favicons from the logo mark in light and dark variants, share card for WhatsApp / LinkedIn / X, Open Graph + Twitter tags, canonical, keywords, theme colour, `AutoPartsStore` JSON-LD, `robots.txt`, `sitemap.xml`; `npm run share-card` re-renders the images
- [x] Fonts: Alegreya headings, Merriweather for all other text (replaced Chakra Petch and Barlow)
- [x] shadcn/ui across the app: make picker (`Dialog` + `Command`), quick view, mobile menu (`Sheet`), currency, year, sort and contact selects, model filter (`Popover` + `Command` + `Checkbox`), remove confirm (`AlertDialog`), Sonner toasts; brand-mapped shadcn tokens; 11 legacy custom components removed
- [x] Make pages redesigned below the hero: live stats intro, toolbar with search, multi-model filter, year, 5 sorts and active-filter chips, spaced responsive grid, new product cards (part toggle, savings, quick view, add with undo toast), cartridge facts band, other-makes tiles, quote CTA
- [x] Product detail page uses the shared part options
- [x] 3D elevated buttons for every variant (from Eat Rrite); coupon, call-to-buy and scroll-to-top use `Button`; legacy clip-path `.btn-primary` removed
- [x] Orange tints removed: neutral accent token, no orange glows or hover fills, eyebrows muted in dark, card borders `#2c2c2c` in dark, always-dark panels made theme-aware
- [x] Theme switch animates as a circular reveal from the toggle (View Transitions, from DayFlow)
- [x] Dark surfaces: sections #181818, cards #121212; product cards back to the orange outline, 4 per row, no orange hover
- [x] Popular products, contact section (home and contact page), about page and footer redesigned; social icons only for real links; top bar "Get a quote" is a link (was a second `h1`)
- [x] Removed `console.log` from `useCartStore` and `UniversalProducts`
- [x] Hero visuals: larger turbo tilted 45° and floating, animated compressor-wheel + boost-gauge backdrop, spinning text badge, client and rating trust badge, glowing "Turbo" in the heading

## Needs the owner

- [ ] Replace the placeholder reviews in `src/data/reviews.ts` with real customer reviews (with permission). They are labelled "Sample review" until then.

- [ ] Set `DATABASE_URL`, `NEON_AUTH_BASE_URL` and a fresh `NEON_AUTH_COOKIE_SECRET` on Vercel.
- [ ] Try sign up, sign in, adding to cart while signed in, and sign out once on localhost (not automated).
- [ ] Decide whether Neon Auth should require email verification (Neon console).

- [ ] Record the live Vercel URL in README and MEMORY, and confirm `brand.siteUrl` (`https://turboshop.ca`) is the real domain.
- [ ] After deploy, paste the URL into WhatsApp (or https://www.opengraph.xyz) to confirm the preview.
- [ ] Pick one package manager: `package-lock.json` is tracked, `bun.lock` is untracked.
- [ ] The make picker now lists only the 12 makes with pages. Honda, Jaguar, Kia, Land Rover, Mercedes, Saab, Smart and Volvo were in the old list with no pages; add product data if they should come back.
- [ ] Only Facebook and Instagram show in the top bar and footer. Add X or YouTube URLs to `brand.social` to show them.
- [ ] Confirm the hero trust numbers in `brandManifest.json` (`trust.clients` "1,200+", `trust.rating` "4.9"). They are placeholders, not real figures.
- [ ] `public/hero/turbo-img.jpg` and `public/about/about-img.png` are not used. Keep or delete.

## Later

- [ ] A vector or 512px logo mark: the current mark is 117×100, so the 180px apple icon is upscaled
- [ ] Wishlist: there is no wishlist store yet, so cards have none
- [ ] Admin view for enquiries (status `new` / `replied` / `closed` is in the table)
- [ ] Password reset and social sign-in
- [ ] Admin screen to edit products and prices (today: edit the seed and run `npm run db:seed`, or edit rows in `npm run db:studio`)
- [ ] Universal products page tabs still use custom markup (not shadcn `Tabs`)
- [ ] Real product photos (most products use `/products/turbo-placeholder.png`)
- [ ] Unused code: `src/components/ShippingSection.tsx`
- [ ] Split large files: `extension/Carousel.tsx` (430 lines), `MobileMenu.tsx`, `Header.tsx`; share one logo component between header, mobile menu and footer
- [ ] Remove the unused shadcn slate variables from `globals.css` if `ui/` does not need them
- [ ] Tests (none today)
