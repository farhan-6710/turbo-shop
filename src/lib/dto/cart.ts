import { z } from "zod";
import { Product } from "@/lib/productTypes";

export const MAX_QUANTITY = 99;

export const cartItemKeySchema = z.object({
  productKey: z.string().min(1).max(64),
  part: z.enum(["left", "right"]),
});

export const cartItemSchema = cartItemKeySchema.extend({
  quantity: z.number().int().min(1).max(MAX_QUANTITY),
});

export const cartMergeSchema = z.array(cartItemSchema).max(200);

/** `{ productKey, part }`: identifies one cart line (POST, DELETE). */
export type CartItemKeyDto = z.infer<typeof cartItemKeySchema>;
/** `{ productKey, part, quantity }`: a cart line (PATCH, merge). */
export type CartItemDto = z.infer<typeof cartItemSchema>;

/** A saved cart line with its product, as `GET /api/cart` returns it. */
export type CartLineDto = CartItemDto & { product: Product };
