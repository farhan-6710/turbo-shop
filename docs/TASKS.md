# Tasks — Turbo Shop

`[x]` done · `[ ]` to do. Product: [PRD](./PRD.md) · Structure: [ARCHITECTURE](./ARCHITECTURE.md).

## Done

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
- [x] Favicon set, share card for WhatsApp / LinkedIn / X, Open Graph + Twitter tags, canonical, keywords, theme colour, `AutoPartsStore` JSON-LD, `robots.txt`, `sitemap.xml`; `npm run share-card` re-renders the images
- [x] Fonts: Alegreya headings, Merriweather paragraphs, Barlow UI labels (replaced Chakra Petch)
- [x] Hero visuals: larger turbo tilted 45° and floating, animated compressor-wheel + boost-gauge backdrop, spinning text badge, client and rating trust badge, glowing "Turbo" in the heading

## Needs the owner

- [ ] Record the live Vercel URL in README and MEMORY, and confirm `brand.siteUrl` (`https://turboshop.ca`) is the real domain.
- [ ] After deploy, paste the URL into WhatsApp (or https://www.opengraph.xyz) to confirm the preview.
- [ ] Pick one package manager: `package-lock.json` is tracked, `bun.lock` is untracked.
- [ ] `SelectVehicleMake` links to makes with no pages (Honda, Jaguar, Kia, Land Rover, Mercedes, Saab, Smart, Volvo) and omits Tiguan, which has pages. Add pages or trim the list.
- [ ] Header top-bar social icons and footer X / YouTube buttons have no links. Add the URLs to `brand.social` or remove the icons.
- [ ] Confirm the hero trust numbers in `brandManifest.json` (`trust.clients` "1,200+", `trust.rating` "4.9"). They are placeholders, not real figures.
- [ ] `public/hero/turbo-img.jpg` and `public/about/about-img.png` are not used. Keep or delete.

## Later

- [ ] Real product photos (most products use `/products/turbo-placeholder.png`)
- [ ] Contact form backend (form is client-side only)
- [ ] Remove `console.log` in `UniversalProducts.tsx` and `useCartStore.ts`
- [ ] Unused code: `src/data/tabsSectionData.tsx` (the API route duplicates it), `src/components/ShippingSection.tsx`
- [ ] Split large files: `extension/Carousel.tsx` (430 lines), `Footer.tsx`, `MobileMenu.tsx`, `CartItem.tsx`, `Header.tsx`; share one logo component between header, mobile menu and footer
- [ ] The 24 make pages repeat the same shell; one dynamic `[make]` route would remove the copies
- [ ] Remove the unused shadcn slate variables from `globals.css` if `ui/` does not need them
- [ ] Tests (none today)
