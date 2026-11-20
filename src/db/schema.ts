import { sql } from "drizzle-orm";
import { check, index, integer, pgSchema, pgTable, text, timestamp, uniqueIndex, uuid } from "drizzle-orm/pg-core";

/** Neon Auth's managed user table. Referenced for foreign keys only; never migrated here. */
const neonAuth = pgSchema("neon_auth");
export const authUsers = neonAuth.table("user", {
  id: uuid("id").primaryKey(),
});

const timestamps = {
  createdAt: timestamp("created_at", { withTimezone: true }).notNull().defaultNow(),
  updatedAt: timestamp("updated_at", { withTimezone: true }).notNull().defaultNow(),
};

export const cartItems = pgTable(
  "cart_items",
  {
    id: uuid("id").primaryKey().defaultRandom(),
    userId: uuid("user_id")
      .notNull()
      .references(() => authUsers.id, { onDelete: "cascade" }),
    productKey: text("product_key").notNull(),
    part: text("part").notNull(),
    quantity: integer("quantity").notNull().default(1),
    ...timestamps,
  },
  (table) => [
    uniqueIndex("cart_items_user_product_part_key").on(table.userId, table.productKey, table.part),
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
