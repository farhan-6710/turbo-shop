# Product Requirements — Turbo Shop

Online storefront for a Canadian turbocharger shop that rebuilds, replaces and sells turbochargers and parts. Visitors find a turbo for their vehicle, add it to a cart and contact the shop to buy. Brand copy, contact and social links are in [`brandManifest.json`](../brandManifest.json).

## Users

| User | Entry | Needs |
| --- | --- | --- |
| Car owner or mechanic | `/` | Understand the services, find a turbo for their make, see the price, contact the shop |
| Returning buyer | `/my-cart` | Review chosen parts, adjust quantity, see totals, call to buy |

## Requirements

**Home.** Top bar (get a quote, social icons), sticky header (logo, nav, cart count, currency, theme toggle, account); the phone number is in the mobile menu, top-bar quote link, footer and cart, full-screen hero (tagline, description, three services, turbo image), popular products carousel, contact section with form, footer.

**Vehicle makes.** A floating "Select vehicle make" panel lists makes. Each supported make has a listing page (breadcrumb, search, category filter, product list) and a detail page per product (gallery carousel, left/right part with prices, add to cart).

**Universal products.** Tabs of universal turbo parts, loaded from `GET /api/tabsData`.

**Cart.** Items keyed by product and part (left or right), quantity controls, remove, coupon field, order summary with a delivery charge (USD 5, CAD 8), payment method image and a "Call to buy now" link. Saved in `localStorage`.

**Currency.** USD or CAD, chosen in the header, saved in `localStorage`.

**Accounts.** Sign up and sign in with email and password (Neon Auth) at `/auth`. Accounts are optional; a signed-in user's cart is saved to their account and follows them across devices.

**Contact.** Contact form saves an enquiry (name, email, phone, product interest, details) to the database, linked to the user when signed in; phone and email links in header and footer.

**Feedback.** Every cart and enquiry change shows a toast (pending, then success or failure, naming the product). Removing from the cart asks for confirmation first.

**Theme.** Dark by default, light available.

## Out of scope today

Online payment, checkout, order tracking, password reset, social sign-in, an admin or CMS for products and enquiries. See [TASKS.md](./TASKS.md).
