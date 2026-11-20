import { findProductsByKeys } from "@/server/catalog/catalogRepository";
import { cartMergeSchema } from "@/lib/dto/cart";
import { mergeCart } from "@/server/cart/cartRepository";
import { fail, getUserId, ok, parseBody, serverError, unauthorized } from "@/server/http";

/** Adds the guest's browser cart to their account after sign-in. Unknown products are skipped. */
export async function POST(request: Request) {
  const userId = await getUserId();
  if (!userId) return unauthorized();
  const items = await parseBody(request, cartMergeSchema);
  if (!items) return fail("Invalid cart.", 400);
  try {
    const known = new Set((await findProductsByKeys(items.map((item) => item.productKey))).map((product) => product.key));
    await mergeCart(userId, items.filter((item) => known.has(item.productKey)));
    return ok({ ok: true });
  } catch (error) {
    return serverError("POST /api/cart/merge", error);
  }
}
