# Product Requirements — Turbo Shop

Online storefront for a Canadian turbocharger shop that rebuilds, replaces and sells turbochargers and parts. Visitors find a turbo for their vehicle, add it to a cart and contact the shop to buy. Brand copy, contact and social links are in [`brandManifest.json`](../brandManifest.json).

## Users

| User | Entry | Needs |
| --- | --- | --- |
| Car owner or mechanic | `/` | Understand the services, find a turbo for their make, see the price, contact the shop |
| Returning buyer | `/my-cart` | Review chosen parts, adjust quantity, see totals, call to buy |

## Requirements

**Home.** Top bar (get a quote, social icons), sticky header (logo, nav, cart count, currency, theme toggle, phone), full-screen hero (tagline, description, three services, turbo image), popular products carousel, contact section with form, footer.

**Vehicle makes.** A floating "Select vehicle make" panel lists makes. Each supported make has a listing page (breadcrumb, search, category filter, product list) and a detail page per product (gallery carousel, left/right part with prices, add to cart).

**Universal products.** Tabs of universal turbo parts, loaded from `GET /api/tabsData`.

**Cart.** Items keyed by product and part (left or right), quantity controls, remove, coupon field, order summary with a delivery charge (USD 5, CAD 8), payment method image and a "Call to buy now" link. Saved in `localStorage`.

**Currency.** USD or CAD, chosen in the header, saved in `localStorage`.

**Contact.** Contact form (client-side only, no submission backend), phone and email links in header and footer.

**Theme.** Dark by default, light available.

## Out of scope today

Online payment, checkout, accounts, order tracking, an admin or CMS, a real form backend. See [TASKS.md](./TASKS.md).
