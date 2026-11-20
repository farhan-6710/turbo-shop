import { productKeyExists } from "@/server/catalog/catalogRepository";
import { cartItemKeySchema, cartItemSchema } from "@/lib/dto/cart";
import { addCartItem, listCart, removeCartItem, setCartQuantity } from "@/server/cart/cartRepository";
import { fail, getUserId, ok, parseBody, serverError, unauthorized } from "@/server/http";

const INVALID = "That product or part isn't available.";

export async function GET() {
  const userId = await getUserId();
  if (!userId) return unauthorized();
  try {
    return ok(await listCart(userId));
  } catch (error) {
    return serverError("GET /api/cart", error);
  }
}

export async function POST(request: Request) {
  const userId = await getUserId();
  if (!userId) return unauthorized();
  const key = await parseBody(request, cartItemKeySchema);
  if (!key || !(await productKeyExists(key.productKey))) return fail(INVALID, 400);
  try {
    await addCartItem(userId, key);
    return ok({ ok: true }, 201);
  } catch (error) {
    return serverError("POST /api/cart", error);
  }
}

export async function PATCH(request: Request) {
  const userId = await getUserId();
  if (!userId) return unauthorized();
  const item = await parseBody(request, cartItemSchema);
  if (!item) return fail(INVALID, 400);
  try {
    await setCartQuantity(userId, item);
    return ok({ ok: true });
  } catch (error) {
    return serverError("PATCH /api/cart", error);
  }
}

export async function DELETE(request: Request) {
  const userId = await getUserId();
  if (!userId) return unauthorized();
  const key = await parseBody(request, cartItemKeySchema);
  if (!key) return fail(INVALID, 400);
  try {
    await removeCartItem(userId, key);
    return ok({ ok: true });
  } catch (error) {
    return serverError("DELETE /api/cart", error);
  }
}
