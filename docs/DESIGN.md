# Design — Turbo Shop

Product: [PRD.md](./PRD.md) · Structure: [ARCHITECTURE.md](./ARCHITECTURE.md) · Rules: [RULES.md](./RULES.md).

## Principles

- **Workshop, not boutique.** Dark charcoal surfaces, one burnt-orange accent, uppercase bold headings. It should feel like a garage that knows engines.
- **Product first.** Turbo images sit on transparent backgrounds over a faint tyre-print pattern, so the metal is the hero.
- **Call to act everywhere.** "Get a quote" bar, phone in the mobile menu and footer, "Call to buy now" in the cart.
- **Angular shapes.** Buttons and carousel arrows use clipped corners (`clip-path`), never pills.

## Typography

| Use | Font | Tailwind | Why |
| --- | --- | --- | --- |
| Headings `h1`–`h4`, top bar, hero service labels, badge numbers | Alegreya 400–900 (variable) | `font-display` (`--font-alegreya`) | Calligraphic serif with weight and character: craft, trust, a shop that knows its trade |
| Everything else: paragraphs, nav, buttons, labels, inputs, prices, toasts | Merriweather 300 / 400 / 700 / 900 | `font-sans` and `font-serif` (both `--font-merriweather`, default on `<body>`) | Sturdy screen serif built for reading; one body face keeps the site consistent |

Both load in `src/app/layout.tsx` with `next/font/google` (`display: swap`). `globals.css` `@layer base` applies `font-display` to `h1`–`h4`. Barlow was dropped: every non-heading text is Merriweather. Merriweather is wide, so the desktop nav is `text-base` at `xl` and `text-lg` at `2xl`, and the header logo does not shrink.

Hero `h1` (`HeroHeading`): title case, extra-bold, with every word matching `brand.taglineHighlight` ("Turbo") in `.text-glow` — `primary` text with a soft three-layer `ember`/`primary` text-shadow (8 / 20 / 38px, 45–16% opacity) that pulses every 3.2s (off under reduced motion). The rest of the heading carries `.text-soft-glow`: a 14px halo of its own colour at 16%, so white text glows faintly on dark and dark text gets a soft shadow on light. Both live in `globals.css` `@layer utilities`. Sizes 48px → 60px (`sm`) → 72px (`xl`) → 96px (`2xl`), line-height 1.05. Hero description: Merriweather Light, 16 → 18px, relaxed leading.

## Colour

Colours are Tailwind theme extensions in `tailwind.config.ts`.

| Token | Value | Role |
| --- | --- | --- |
| `primary` | `#d16527` | Accent: top bar, buttons, borders, icons |
| `primaryhover` | `#b3521a` | Accent hover |
| `ember` | `#f2a13a` | Hot end of the hero boost-gauge gradient |
| `blackOne` | `#121212` | Dark page background |
| `blackTwo` | `#181818` | Dark raised surface (cards, footer bar, scrolled header) |
| `whiteOne` | `#ffffff` | Light page background, text on dark |
| `whiteTwo` | `#f9f9f9` | Light raised surface |
| `orange-500` | Tailwind default | Some hover states (footer links) |

`globals.css` holds the shadcn HSL tokens (`--background`, `--card`, `--muted`, `--accent`, `--border`, `--ring`, …) mapped to this palette: background = `whiteOne` / `blackOne`, card = `whiteOne` / `blackOne` (#121212), primary and ring = `#d16527`, accent = neutral grey (never an orange tint: hover and selected backgrounds in menus, selects and the make picker are grey), border = `24 6% 89%` light / `#2c2c2c` dark. `tailwind.config.ts` exposes them as `bg-card`, `text-muted-foreground`, `border-border` and so on, and `* { border-color: hsl(var(--border)) }` is the default border. `primary` is an object (`DEFAULT` + `foreground`), so CSS must use `theme("colors.primary.DEFAULT")`.

## Themes

**Surfaces in dark:** sections `#181818` (`bg-whiteTwo dark:bg-blackTwo`), cards and panels `#121212` (`bg-card`). Product cards use the border token (`#2c2c2c` in dark); the image fills the card edge to edge on the section colour, separated from the content by a bottom border only; hover only lifts the card with a neutral shadow, never an orange glow.

**Theme switch:** `ModeToggle` uses the View Transitions API (ported from DayFlow): the new theme grows as a circle from the toggle over 850ms (`theme-reveal` in `globals.css`). Falls back to an instant switch without the API or under reduced motion.

`next-themes` with `attribute="class"`, default `dark`. Every section sets both: `bg-whiteOne dark:bg-blackOne`, `text-blackTwo dark:text-whiteOne`. The tyre-print pattern is at full opacity in dark and 0.3 in light. Logos swap between `brand.logo.dark` and `brand.logo.light`.

## Layout

- Container: `container mx-auto` for header and footer; hero uses `max-w-7xl`, `2xl:max-w-[90rem]`.
- Breakpoints: Tailwind defaults plus `xs` 475px. Desktop nav shows from `xl`; below it, a slide-in `MobileMenu`. Smallest supported width: 310px. Below `sm` the fixed "Select vehicle make" tab shows only its car icon.
- **Hero:** fills the first screen from `lg` up (`min-h-hero` = `100svh − 9.25rem`, the height of the top bar plus header). Grid of 10 columns: copy spans 6, visual spans 4.
  - Left: tagline, description, `HeroTrustBadge` (client icon stack + `brand.trust.clients`, star rating + `brand.trust.rating`), three service labels.
  - Right (`HeroVisual`, square, up to 30rem / 36rem at `2xl`): `HeroBackdrop` SVG behind a turbo at 74% width, tilted 45° clockwise and floating 10px up and down. `HeroSpinBadge` (text ring `brand.badgeRing` fitted with `textLength`, around a spinning fan) sits in the gauge's bottom gap.
  - `HeroBackdrop` layers: orange radial glow → 16-blade compressor wheel turning every 24s → dashed orbit ring turning backwards every 60s → 270° boost gauge (track, `primary`→`ember` gradient arc with a neon blur, 41 ticks with every 5th major) that sweeps to 82% on load while its ticks light up in step.
- Shadow: `shadow-dark` (`0 2px 50px rgba(0,0,0,0.7)`).

## Motion

- Page transitions: `TransitionLink` adds `.page-transition` to `<body>` (opacity 0, `translateY(40px)`, 12px blur) for 500 ms, then navigates; `usePreLoaderAnimation` plays it in reverse on arrival.
- Hero: heading letters (`inline-block`, so the rise actually moves them) rise one by one (0.02s stagger after 0.75s), description un-blurs, trust badge rises, service lines slide in from the right, turbo swings from 15° to 45° and then floats, gauge sweeps up over 2.2s, spin badge pops in.
- Spins are named Tailwind animations (`animate-spin-wheel` 24s, `animate-spin-orbit` 60s reverse, `animate-spin-badge` 18s, `animate-spin-fan` 3s); all carry `motion-reduce:animate-none`. Dynamic `animate-[…]` strings built at runtime do not work with Tailwind JIT.
- Universal products tabs and popular products carousel animate with framer-motion and Embla.
- `.btn_hotline` ("Select vehicle make") floats up and down (2s loop).

## Icon and share card

- **Favicon:** the logo mark (orange "TS" with the turbo), cut from the left 117px of the wordmark, no glow. `favicon-light.png` (from `logo-light.png`) shows on light browser UI, `favicon-dark.png` (from `logo-dark.png`, white turbo) on dark UI. The apple-touch icon sets the dark mark on charcoal. The source mark is only 100px tall; a vector or 512px mark would sharpen the 180px apple icon.
- **Share card (1200×630):** charcoal with the tyre pattern; left: logo, the hero heading with glowing "Turbo", one Merriweather line; right: the tilted turbo on the compressor wheel and gauge; bottom: orange bar with the domain and phone. Same fonts and colours as the site.
- Sources in `scripts/share-card/`; render with `npm run share-card`.

## Cart (`/my-cart`)

Eyebrow "Your cart" and "Parts you've picked", then a two-column grid (lines | 24rem summary, sticky from `lg`).

- **Line** (`CartLineItem`): card with the image full-bleed on the left (on top on phones, 16:10) and a border between; eyebrow `brand · Left part`, Alegreya title linking to the product, OEM part number; dashed divider; unit price (`PriceTag` with saving), `QuantityStepper`, line total. Remove is a ghost trash button that opens `ConfirmationModal`.
- **QuantityStepper:** a recessed tray (`whiteTwo` / `blackTwo`, border, rounded-xl) holding two 3D outline icon buttons around the count; both lock while the change saves; − stops at 1, + at 99.
- **Summary** (`CartSummary`): header with item count, subtotal / delivery / coupon discount (green) / total, `CouponForm` (inline error, applied state with Remove), then a recessed footer with "Call to buy now" and the accepted payment methods.

## Loading, empty and error states

Every screen that loads or lists data has all three (see ARCHITECTURE for the table).

- **Loading:** phantom-ui skeletons, ported from DayFlow. `Phantom` wraps the real components with placeholder data, so the shimmer matches the screen; blocks use `--muted`, the sweep `--card` at 70%, 6px radius for text. Never a spinner or a "Loading…" line.
- **Empty** (`EmptyState`): dashed card, round icon tile, Alegreya title, one-line reason, and the next step as buttons.
- **Error** (`ErrorState`): same card with a solid border and a red alert icon, a plain-language reason, "Try again" when a retry exists, and a way home. Details stay in the server log.

## Buttons

Every shadcn `Button` variant except `ghost` and `link`, every `SelectTrigger`, the "Select vehicle make" tab, the header cart button and its count badge are 3D elevated, ported from Eat Rrite (`.btn-3d` + `.btn-3d-primary|secondary|outline|destructive` in `globals.css`): a gradient face and a separate gradient border (two background layers), an inset highlight on top and shade at the bottom, a soft drop shadow, 1px lift and brighten on hover, 1px press with an inner shadow. Dark mode gives outline and secondary a charcoal face (`#262626` → `#181818`). Never hand-style a `<button>` with `bg-primary`; use `Button`.

## Greys

All greys are neutral (hue 0): `muted`, `secondary`, `border`, `input` tokens, and Tailwind `neutral-*` instead of the warm `stone-*`, which read as brown on hover in dark mode.

## Orange usage

Orange is for text accents, icons, solid primary buttons, badges and the hero. No low-opacity orange backgrounds, glows or hover fills anywhere (they looked cheap). Section eyebrows are orange in light and `stone-400` in dark. Panels that used to be always dark (make picker header, cartridge facts, quote CTA, contact pitch panel, about panels) follow the theme.

## Interactive components

All modals, menus and pickers are shadcn/ui: make picker `Dialog` + `Command`, quick view `Dialog`, mobile menu `Sheet`, currency, year, sort and contact-form product `Select`, model filter `Popover` + `Command` + `Checkbox`, part switch `ToggleGroup`, remove-from-cart `AlertDialog`, hints `Tooltip`, notices `Sonner` toasts (add, remove with undo, shipping notice). Don't build custom versions of these.

## Make pages (`/<make>-products`)

The hero (`BreadcrumbSection`) stays as it is. Below it:

1. **Catalogue** (`whiteTwo` / `blackTwo`, default top border): `ListingIntro` (eyebrow, "Turbos & cartridges built for your **{make}**" with the make in `.text-glow`, a 4-tile stat grid: products, models, starting price, best saving, all computed from the data), `ListingToolbar` (search across model, engine, year and part numbers; model multi-select with counts; year; sort; result count and removable chips with "Clear all"), `ProductGrid` (1 / 2 / 3 columns, 24–32px gaps, cards fade and reflow on filter changes; empty state with "Clear filters"). A make with no products shows `EmptyCatalogue` (get a quote, call) instead of the intro, toolbar and grid.
2. **Product card** (`grid` 1 / 2 / 3 / 4 columns, 24px gaps): border-token outline, full-bleed 4:3 image (no padding or inset panel, `border-b` only) that zooms 5% on hover; content below has 16px padding; discount and tag badges; quick-view button (fades in on hover from `sm`); eyebrow `brand · model`; Alegreya title (2 lines max); year and OEM part number; dashed divider; Left/Right `ToggleGroup` when there are two parts; price with strike-through and "Save n%"; full-width Add to cart (turns into "In cart · View" plus a remove button) and a details button. The card lifts 4px with a neutral shadow on hover. The same card is used for popular products, without detail links (those parts have no detail page).
3. **Cartridge facts** (always dark, tyre pattern, orange glow): four numbered spec-sheet tiles.
4. **Shop another make:** tiles with a large faint monogram, product count and arrow.
5. **Quote CTA:** dark rounded panel reusing `HeroBackdrop` with the tilted turbo, call and quote buttons.

## Home and other sections

- **Home order:** hero → popular products → cartridge facts → reviews → FAQ → contact → brand CTA → footer. **About:** about → reviews → FAQ → brand CTA.
- **Reviews** (`components/reviews/`): eyebrow, "Real **customer** stories", orange underline bar, big faint count (`06`); looping Embla carousel (1 / 2 / 3 per view), centred card full strength and lifted, others scaled 94% at 70% opacity; prev, dot pills (active widens), next. Copy in `src/data/reviews.ts` is **placeholder** text until real reviews arrive.
- **FAQ** (`components/faq/FaqSection.tsx`): sticky left column (heading, "Still have a question?" card with Call and Ask online) and a shadcn `Accordion` of numbered cards; the open card's number turns orange and it gains a shadow. Copy in `src/data/faqs.ts`, restating facts already on the site.
- **CTA banners** (`components/shared/CtaBanner.tsx`): one layout, two uses: `QuoteCta` on make pages ("Send us your part number. / We'll quote it.") and `BrandCta` before the footer on home and about ("Rebuild, replace or upgrade. / Talk to a turbo specialist."). The second line is the glowing accent.

- **Popular products:** eyebrow "Universal parts", "Popular **turbo parts**", slide counter (`05 / 13`), round prev/next, Embla carousel of shared product cards (1 / 2 / 3 / 4 per view, autoplay 4s, pauses on hover, focus and reduced motion), progress bar, link to `/universal-products`.
- **Contact section** (home and `/contact-us`): dark panel with the pitch, phone and email tiles and two `StatGauge` dials (270° like the hero gauge, fill on scroll); form card with shadcn `Input`, `Select`, `Textarea`, `Label`.
- **About:** story, service chips, gauges, and the hero wheel + gauge + tilted turbo in a dark panel.
- **Footer:** default top border (no orange hairline). A services strip (the three `brand.services`, numbered; on hover the row darkens, the icon tile fills solid orange, tilts and its icon turns), then brand column (light / dark logo by CSS, no mount flash) with `SocialLinks` (only networks present in `brand.social`), Explore and Shop by make (all makes, two columns; links slide an arrow in on hover), and a "Talk to a specialist" card (call and email tiles, quote button). Then the **showpiece** (`FooterShowpiece` + `FooterGauge`): eyebrow "Built for boost", a full-width 180° boost gauge in the hero's language (neutral track, `primary`→`ember` neon arc, 31 ticks with 0–30 PSI labels, a `destructive` redline, orange hub glow, tyre-print pattern behind), a live PSI readout, and the shop name across the base: "TURBO" in `.text-glow`, "SHOP" in `.text-outline`, split either side of the needle hub; each letter lifts and fills orange on hover. The needle springs (slight overshoot) to 82% when the footer scrolls into view, follows a mouse across the gauge and springs back on leave; touch shows the sweep only, reduced motion shows it at rest. "Rebuild • Replace • Upgrade" (from `brand.badgeRing`) sits under it. Bottom bar: copyright with the domain and the accepted payment methods.

## Component hierarchy

1. **Pages** — `src/app/**/page.tsx`. Each page renders `HeaderTop`, `Header`, `SelectVehicleMake`, `ShippingFeeToast`, its sections, `ScrollToTop`, `Footer`.
2. **Sections** — `HeroSection`, `PopularProductsSection`, `ContactUsSection`, `AboutSection`, `ProductsSection`, `ProductDetails`, `MyCart`, `UniversalProducts`.
3. **Composites** — `components/product/*` (card, quick view, part options), carousels, toolbar and filters, cart rows, `CurrencySelect`, `MobileMenu`.
4. **Primitives** — `components/ui/*` (shadcn), `.btn-primary` / `.btn-secondary` in `globals.css`.

## Screens

```
Home
├── HeaderTop (get a quote, socials)
├── Header (logo, nav, cart, currency, theme, account)
├── SelectVehicleMake (floating panel) + ShippingFeeToast
├── HeroSection (6:4 — tagline, description, trust badge, services | HeroVisual: HeroBackdrop wheel + gauge, tilted turbo, spin badge)
├── PopularProductsSection (carousel + arrows)
├── ContactUsSection (pitch card, form, progress bars, image)
└── Footer (logo, quick links, socials, contact, copyright)

/<make>-products → BreadcrumbSection + ProductsSection (intro + toolbar + grid, cartridge facts, other makes, quote CTA)
/<make>-products/[id] → ProductDetails (SpecialCarousel, PartOptions)
/my-cart → MyCart (CartItemList | OrderSummary, coupon, payment methods)
```
