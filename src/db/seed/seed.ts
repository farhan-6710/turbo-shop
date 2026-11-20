/**
 * Loads the catalogue (makes, products, prices) from the files in src/db/seed/products into Neon.
 * Safe to run again: every row is upserted by its natural key. Run with `npm run db:seed`.
 */
import { neon } from "@neondatabase/serverless";
import { sql } from "drizzle-orm";
import { drizzle } from "drizzle-orm/neon-http";
import { makes, productPrices, products } from "../schema";
import { MAKE_SEEDS, POPULAR_SEED, SeedProduct } from "./catalogue";

const CURRENCIES = { usd: "USD", cad: "CAD" } as const;
const SIDES = ["left", "right"] as const;

const db = drizzle(neon(process.env.DATABASE_URL ?? ""));

/** "$452.00 USD" → 45200; "" or "N/A" → null. */
const toCents = (price: string | undefined): number | null => {
  const value = Number.parseFloat((price ?? "").replace(/[^0-9.]/g, ""));
  return Number.isFinite(value) ? Math.round(value * 100) : null;
};

const blankToNull = (value: string | undefined) => (value && value.trim() ? value.trim() : null);

const imagesOf = (product: SeedProduct) => (Array.isArray(product.imgPath) ? product.imgPath : [product.imgPath]);

const seedMakes = async () => {
  const rows = MAKE_SEEDS.map((make, index) => ({ slug: make.slug, name: make.name, sortOrder: index }));
  const saved = await db
    .insert(makes)
    .values(rows)
    .onConflictDoUpdate({ target: makes.slug, set: { name: sql`excluded.name`, sortOrder: sql`excluded.sort_order` } })
    .returning({ id: makes.id, slug: makes.slug });
  return new Map(saved.map((make) => [make.slug, make.id]));
};

const productRow = (product: SeedProduct, prefix: string, makeId: string | null, sortOrder: number) => ({
  key: `${prefix}-${product.id}`,
  makeId,
  number: product.id,
  modelName: product.modelName.trim(),
  subtitle: blankToNull(product.subTitle),
  category: blankToNull(product.category),
  yearRange: blankToNull(product.year),
  leftPartNumber: blankToNull(product.leftPartNumber),
  rightPartNumber: blankToNull(product.rightPartNumber),
  imagePaths: imagesOf(product),
  tag: blankToNull(product.tag),
  description: blankToNull(product.description),
  sortOrder,
});

const allProductRows = (makeIds: Map<string, string>) => [
  ...MAKE_SEEDS.flatMap((make) =>
    make.products.map((product, index) => productRow(product, make.slug, makeIds.get(make.slug) ?? null, index))
  ),
  ...POPULAR_SEED.map((product, index) => productRow(product, "universal", null, index)),
];

const seedProducts = async (makeIds: Map<string, string>) => {
  const saved = await db
    .insert(products)
    .values(allProductRows(makeIds))
    .onConflictDoUpdate({
      target: products.key,
      set: {
        makeId: sql`excluded.make_id`,
        modelName: sql`excluded.model_name`,
        subtitle: sql`excluded.subtitle`,
        category: sql`excluded.category`,
        yearRange: sql`excluded.year_range`,
        leftPartNumber: sql`excluded.left_part_number`,
        rightPartNumber: sql`excluded.right_part_number`,
        imagePaths: sql`excluded.image_paths`,
        tag: sql`excluded.tag`,
        description: sql`excluded.description`,
        sortOrder: sql`excluded.sort_order`,
      },
    })
    .returning({ id: products.id, key: products.key });
  return new Map(saved.map((product) => [product.key, product.id]));
};

const priceRows = (product: SeedProduct, productId: string) =>
  Object.entries(CURRENCIES).flatMap(([field, currency]) =>
    SIDES.flatMap((side) => {
      const prices = product.prices[field as keyof typeof CURRENCIES];
      const priceCents = toCents(prices[`${side}Current`]);
      if (priceCents === null) return [];
      return [{ productId, currency, side, priceCents, originalPriceCents: toCents(prices[`${side}Original`]) }];
    })
  );

const allPriceRows = (productIds: Map<string, string>) => [
  ...MAKE_SEEDS.flatMap((make) => make.products.flatMap((product) => priceRows(product, productIds.get(`${make.slug}-${product.id}`) ?? ""))),
  ...POPULAR_SEED.flatMap((product) => priceRows(product, productIds.get(`universal-${product.id}`) ?? "")),
];

const seedPrices = async (productIds: Map<string, string>) => {
  const rows = allPriceRows(productIds);
  await db
    .insert(productPrices)
    .values(rows)
    .onConflictDoUpdate({
      target: [productPrices.productId, productPrices.currency, productPrices.side],
      set: { priceCents: sql`excluded.price_cents`, originalPriceCents: sql`excluded.original_price_cents` },
    });
  return rows.length;
};

const main = async () => {
  const makeIds = await seedMakes();
  const productIds = await seedProducts(makeIds);
  const priceCount = await seedPrices(productIds);
  console.log(`Seeded ${makeIds.size} makes, ${productIds.size} products, ${priceCount} prices.`);
};

main().catch((error) => {
  console.error("Seed failed:", error);
  process.exit(1);
});
