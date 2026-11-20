import { sql } from "drizzle-orm";
import { check, index, integer, pgSchema, pgTable, text, timestamp, unique, uniqueIndex, uuid } from "drizzle-orm/pg-core";

/** Neon Auth's managed user table. Referenced for foreign keys only; never migrated here. */
const neonAuth = pgSchema("neon_auth");
export const authUsers = neonAuth.table("user", {
  id: uuid("id").primaryKey(),
});

const timestamps = {
  createdAt: timestamp("created_at", { withTimezone: true }).notNull().defaultNow(),
  updatedAt: timestamp("updated_at", { withTimezone: true }).notNull().defaultNow(),
};

/** Vehicle makes with a catalogue page at `/<slug>-products`. */
export const makes = pgTable("makes", {
  id: uuid("id").primaryKey().defaultRandom(),
  slug: text("slug").notNull().unique(),
  name: text("name").notNull(),
  sortOrder: integer("sort_order").notNull().default(0),
  ...timestamps,
});

/**
 * Turbos, cartridges and parts. `key` is the public id used in URLs and carts (`bmw-1`, `universal-3`).
 * `make_id` is null for universal parts (shown as popular products on the home page).
 */
export const products = pgTable(
  "products",
  {
    id: uuid("id").primaryKey().defaultRandom(),
    key: text("key").notNull().unique(),
    makeId: uuid("make_id").references(() => makes.id, { onDelete: "restrict" }),
    number: integer("number").notNull(),
    modelName: text("model_name").notNull(),
    subtitle: text("subtitle"),
    category: text("category"),
    yearRange: text("year_range"),
    leftPartNumber: text("left_part_number"),
    rightPartNumber: text("right_part_number"),
    imagePaths: text("image_paths").array().notNull().default(sql`'{}'::text[]`),
    tag: text("tag"),
    description: text("description"),
    sortOrder: integer("sort_order").notNull().default(0),
    ...timestamps,
  },
  (table) => [
    index("products_make_id_sort_idx").on(table.makeId, table.sortOrder),
    unique("products_make_number_key").on(table.makeId, table.number),
  ]
);

/** One price per product, currency and side. Amounts are in cents; `original` is the struck-through price. */
export const productPrices = pgTable(
  "product_prices",
  {
    id: uuid("id").primaryKey().defaultRandom(),
    productId: uuid("product_id")
      .notNull()
      .references(() => products.id, { onDelete: "cascade" }),
    currency: text("currency").notNull(),
    side: text("side").notNull(),
    priceCents: integer("price_cents").notNull(),
    originalPriceCents: integer("original_price_cents"),
    ...timestamps,
  },
  (table) => [
    uniqueIndex("product_prices_product_currency_side_key").on(table.productId, table.currency, table.side),
    check("product_prices_currency_check", sql`${table.currency} in ('USD', 'CAD')`),
    check("product_prices_side_check", sql`${table.side} in ('left', 'right')`),
    check("product_prices_amount_check", sql`${table.priceCents} >= 0 and (${table.originalPriceCents} is null or ${table.originalPriceCents} >= 0)`),
  ]
);

export const cartItems = pgTable(
  "cart_items",
  {
    id: uuid("id").primaryKey().defaultRandom(),
    userId: uuid("user_id")
      .notNull()
      .references(() => authUsers.id, { onDelete: "cascade" }),
    productKey: text("product_key")
      .notNull()
      .references(() => products.key, { onDelete: "cascade", onUpdate: "cascade" }),
    part: text("part").notNull(),
    quantity: integer("quantity").notNull().default(1),
    ...timestamps,
  },
  (table) => [
    uniqueIndex("cart_items_user_product_part_key").on(table.userId, table.productKey, table.part),
    index("cart_items_product_key_idx").on(table.productKey),
    check("cart_items_part_check", sql`${table.part} in ('left', 'right')`),
    check("cart_items_quantity_check", sql`${table.quantity} > 0`),
  ]
);

export const enquiries = pgTable(
  "enquiries",
  {
    id: uuid("id").primaryKey().defaultRandom(),
    userId: uuid("user_id").references(() => authUsers.id, { onDelete: "set null" }),
    fullName: text("full_name").notNull(),
    email: text("email").notNull(),
    phone: text("phone").notNull(),
    productInterest: text("product_interest").notNull(),
    details: text("details").notNull(),
    status: text("status").notNull().default("new"),
    ...timestamps,
  },
  (table) => [
    index("enquiries_user_id_idx").on(table.userId),
    index("enquiries_created_at_idx").on(table.createdAt.desc()),
    check("enquiries_status_check", sql`${table.status} in ('new', 'replied', 'closed')`),
  ]
);
