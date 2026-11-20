import "server-only";
import { cache } from "react";
import { and, asc, count, eq, inArray, isNull } from "drizzle-orm";
import { db } from "@/db/client";
import { makes, productPrices, products } from "@/db/schema";
import { Product } from "@/lib/productTypes";
import { MakeSummary, makePath } from "@/lib/catalogTypes";
import { toProduct } from "./toProduct";

type ProductRow = typeof products.$inferSelect;
type PriceRow = typeof productPrices.$inferSelect;

/** Prices for many products in one query, grouped by product id. */
const pricesFor = async (productIds: string[]): Promise<Map<string, PriceRow[]>> => {
  if (productIds.length === 0) return new Map();
  const rows = await db.select().from(productPrices).where(inArray(productPrices.productId, productIds));
  const grouped = new Map<string, PriceRow[]>();
  rows.forEach((row) => grouped.set(row.productId, [...(grouped.get(row.productId) ?? []), row]));
  return grouped;
};

const withPrices = async (rows: ProductRow[], makeName: string | null): Promise<Product[]> => {
  const prices = await pricesFor(rows.map((row) => row.id));
  return rows.map((row) => toProduct(row, prices.get(row.id) ?? [], makeName));
};

/** Every make with its product count, in display order. Cached per request. */
export const listMakes = cache(async (): Promise<MakeSummary[]> => {
  const rows = await db
    .select({ slug: makes.slug, name: makes.name, productCount: count(products.id) })
    .from(makes)
    .leftJoin(products, eq(products.makeId, makes.id))
    .groupBy(makes.id)
    .orderBy(asc(makes.sortOrder));
  return rows.map((row) => ({ ...row, path: makePath(row.slug) }));
});

export const findMake = cache(async (slug: string) => {
  const [make] = await db.select().from(makes).where(eq(makes.slug, slug)).limit(1);
  return make ?? null;
});

/** A make's products in display order, or null if the make does not exist. */
export const listMakeProducts = cache(async (slug: string): Promise<Product[] | null> => {
  const make = await findMake(slug);
  if (!make) return null;
  const rows = await db.select().from(products).where(eq(products.makeId, make.id)).orderBy(asc(products.sortOrder));
  return withPrices(rows, make.name);
});

/** One product of a make by its number in the URL, or null. */
export const findMakeProduct = cache(async (slug: string, number: number): Promise<Product | null> => {
  const make = await findMake(slug);
  if (!make) return null;
  const [row] = await db
    .select()
    .from(products)
    .where(and(eq(products.makeId, make.id), eq(products.number, number)))
    .limit(1);
  return row ? (await withPrices([row], make.name))[0] : null;
});

/** Make slug and product number of every make's product, for prerendering product pages. */
export const listProductRoutes = async (): Promise<{ slug: string; number: number }[]> =>
  db
    .select({ slug: makes.slug, number: products.number })
    .from(products)
    .innerJoin(makes, eq(products.makeId, makes.id));

/** Universal parts (no make), shown as popular products. */
export const listPopularProducts = cache(async (): Promise<Product[]> => {
  const rows = await db.select().from(products).where(isNull(products.makeId)).orderBy(asc(products.sortOrder));
  return withPrices(rows, null);
});

/** Products by key with their make names, for cart lines. */
export const findProductsByKeys = async (keys: string[]): Promise<Product[]> => {
  if (keys.length === 0) return [];
  const rows = await db
    .select({ product: products, makeName: makes.name })
    .from(products)
    .leftJoin(makes, eq(products.makeId, makes.id))
    .where(inArray(products.key, keys));
  const prices = await pricesFor(rows.map((row) => row.product.id));
  return rows.map((row) => toProduct(row.product, prices.get(row.product.id) ?? [], row.makeName));
};

export const productKeyExists = async (key: string): Promise<boolean> => {
  const [row] = await db.select({ key: products.key }).from(products).where(eq(products.key, key)).limit(1);
  return Boolean(row);
};
