/**
 * Static image paths, grouped by the `public/` subfolder that owns them.
 * Logos live in `brandManifest.json` (`brand.logo`), not here.
 * Product photos are referenced from `src/data/` and live in `public/products/`.
 */
export const IMAGES = {
  hero: {
    turbo: "/hero/turbo-img.png",
  },
  about: {
    main: "/about/about-img.png",
  },
  products: {
    placeholder: "/products/turbo-placeholder.png",
    cartPlaceholder: "/products/img-placeholder.svg",
  },
  payments: {
    cards: "/payments/payments-2.png",
  },
  patterns: {
    tyrePrint: "/patterns/tyre-print.svg",
  },
} as const;
