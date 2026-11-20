import "server-only";
import { and, eq, sql } from "drizzle-orm";
import { db } from "@/db/client";
import { cartItems } from "@/db/schema";
import { CartItemDto, CartItemKeyDto, CartLineDto } from "@/lib/dto/cart";
import { findProductsByKeys } from "@/server/catalog/catalogRepository";

const lineOf = (userId: string, key: CartItemKeyDto) =>
  and(eq(cartItems.userId, userId), eq(cartItems.productKey, key.productKey), eq(cartItems.part, key.part));

const toDto = (row: { productKey: string; part: string; quantity: number }): CartItemDto => ({
  productKey: row.productKey,
  part: row.part as CartItemDto["part"],
  quantity: row.quantity,
});

/** The user's cart lines, each with its current product data. */
export const listCart = async (userId: string): Promise<CartLineDto[]> => {
  const rows = await db
    .select({ productKey: cartItems.productKey, part: cartItems.part, quantity: cartItems.quantity })
    .from(cartItems)
    .where(eq(cartItems.userId, userId))
    .orderBy(cartItems.createdAt);
  const products = new Map((await findProductsByKeys(rows.map((row) => row.productKey))).map((product) => [product.key, product]));
  return rows.flatMap((row) => {
    const product = products.get(row.productKey);
    return product ? [{ ...toDto(row), product }] : [];
  });
};

/** Adds a line with quantity 1; does nothing if the line already exists. */
export const addCartItem = async (userId: string, key: CartItemKeyDto): Promise<void> => {
  await db.insert(cartItems).values({ userId, ...key }).onConflictDoNothing();
};

export const setCartQuantity = async (userId: string, item: CartItemDto): Promise<void> => {
  await db.update(cartItems).set({ quantity: item.quantity }).where(lineOf(userId, item));
};

export const removeCartItem = async (userId: string, key: CartItemKeyDto): Promise<void> => {
  await db.delete(cartItems).where(lineOf(userId, key));
};

/** Upserts browser-cart lines after sign-in, keeping the larger quantity when a line exists. */
export const mergeCart = async (userId: string, items: CartItemDto[]): Promise<void> => {
  if (items.length === 0) return;
  await db
    .insert(cartItems)
    .values(items.map((item) => ({ userId, ...item })))
    .onConflictDoUpdate({
      target: [cartItems.userId, cartItems.productKey, cartItems.part],
      set: { quantity: sql`greatest(${cartItems.quantity}, excluded.quantity)` },
    });
};
