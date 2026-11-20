# Design — Turbo Shop

Product: [PRD.md](./PRD.md) · Structure: [ARCHITECTURE.md](./ARCHITECTURE.md) · Rules: [RULES.md](./RULES.md).

## Principles

- **Workshop, not boutique.** Dark charcoal surfaces, one burnt-orange accent, uppercase bold headings. It should feel like a garage that knows engines.
- **Product first.** Turbo images sit on transparent backgrounds over a faint tyre-print pattern, so the metal is the hero.
- **Call to act everywhere.** Phone number in the header, "Get a quote" bar, "Call to buy now" in the cart.
- **Angular shapes.** Buttons and carousel arrows use clipped corners (`clip-path`), never pills.

## Typography

| Use | Font | Tailwind | Why |
| --- | --- | --- | --- |
| Headings `h1`–`h4`, top bar, hero service labels, badge numbers | Alegreya 400–900 (variable) | `font-display` (`--font-alegreya`) | Calligraphic serif with weight and character: craft, trust, a shop that knows its trade |
| Paragraphs (`p`) | Merriweather 300 / 400 / 700 | `font-serif` (`--font-merriweather`) | Sturdy screen serif built for long reading |
| UI labels: nav, buttons, prices, inputs, badge ring text | Barlow 300–700 | `font-sans` (`--font-barlow`, default on `<body>`) | Grotesk from highway signage; keeps small uppercase UI crisp |

All three load in `src/app/layout.tsx` with `next/font/google` (`display: swap`). `globals.css` `@layer base` applies `font-display` to `h1`–`h4` and `font-serif` to `p`, so no class is needed for either.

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

`globals.css` also holds the default shadcn slate HSL variables (`--background`, `--primary`, …) for the `ui/` primitives; the site's own surfaces use the tokens above. Borders: `gray-200` light, `stone-800` dark.

## Themes

`next-themes` with `attribute="class"`, default `dark`. Every section sets both: `bg-whiteOne dark:bg-blackOne`, `text-blackTwo dark:text-whiteOne`. The tyre-print pattern is at full opacity in dark and 0.3 in light. Logos swap between `brand.logo.dark` and `brand.logo.light`.

## Layout

- Container: `container mx-auto` for header and footer; hero uses `max-w-7xl`, `2xl:max-w-[90rem]`.
- Breakpoints: Tailwind defaults plus `xs` 475px. Desktop nav shows from `xl`; below it, a slide-in `MobileMenu`.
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

- **Icon:** charcoal rounded square, orange Alegreya Black "T" with an ember glow, ringed by the hero's 270° boost gauge lit to 82%. Readable at 16px.
- **Share card (1200×630):** charcoal with the tyre pattern; left: logo, the hero heading with glowing "Turbo", one Merriweather line; right: the tilted turbo on the compressor wheel and gauge; bottom: orange bar with the domain and phone. Same fonts and colours as the site.
- Templates in `scripts/share-card/`; render with `npm run share-card`.

## Component hierarchy

1. **Pages** — `src/app/**/page.tsx`. Each page renders `HeaderTop`, `Header`, `SelectVehicleMake`, `ShippingFeeToast`, its sections, `ScrollToTop`, `Footer`.
2. **Sections** — `HeroSection`, `PopularProductsSection`, `ContactUsSection`, `AboutSection`, `ProductsSection`, `ProductDetails`, `MyCart`, `UniversalProducts`.
3. **Composites** — carousels, filters, cart rows, `CustomDropdown`, `MobileMenu`.
4. **Primitives** — `components/ui/*` (shadcn), `.btn-primary` / `.btn-secondary` in `globals.css`.

## Screens

```
Home
├── HeaderTop (get a quote, socials)
├── Header (logo, nav, cart, currency, theme, phone)
├── SelectVehicleMake (floating panel) + ShippingFeeToast
├── HeroSection (6:4 — tagline, description, trust badge, services | HeroVisual: HeroBackdrop wheel + gauge, tilted turbo, spin badge)
├── PopularProductsSection (carousel + arrows)
├── ContactUsSection (pitch card, form, progress bars, image)
└── Footer (logo, quick links, socials, contact, copyright)

/<make>-products → BreadcrumbSection + ProductsSection (search, filter, list)
/<make>-products/[id] → ProductDetails (SpecialCarousel, left/right pricing, add to cart)
/my-cart → MyCart (CartItemList | OrderSummary, coupon, payment methods)
```
