/** A make as the UI needs it: name, URL slug, catalogue path and how many products it has. */
export interface MakeSummary {
  slug: string;
  name: string;
  path: string;
  productCount: number;
}

export const makePath = (slug: string): string => `/${slug}-products`;

/** `bmw-products` → `bmw`; null for anything that is not a make catalogue path segment. */
export const makeSlugFromSegment = (segment: string): string | null =>
  segment.endsWith("-products") ? segment.slice(0, -"-products".length) : null;

const UNIVERSAL_PREFIX = "universal";

/** The database key of a product. Older browser carts stored products without one, so derive it then. */
export const productKeyOf = (product: { key?: string; brand?: string; id: number }): string =>
  product.key ?? `${product.brand ? product.brand.toLowerCase() : UNIVERSAL_PREFIX}-${product.id}`;

/** Detail page of a make product (`bmw-1` → `/bmw-products/1`); null for universal parts, which have none. */
export const productPath = (product: { key?: string; brand?: string; id: number }): string | null => {
  const key = productKeyOf(product);
  const slug = key.slice(0, key.lastIndexOf("-"));
  return slug === UNIVERSAL_PREFIX ? null : `${makePath(slug)}/${product.id}`;
};
