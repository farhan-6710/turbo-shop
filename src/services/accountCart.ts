import { productKeyOf } from "@/lib/catalogTypes";
import { CartItemDto, CartLineDto } from "@/lib/dto/cart";
import * as cartApi from "@/services/cartApi";
import useCartStore, { CartLine } from "@/store/useCartStore";

const toDtos = (cart: CartLine[]): CartItemDto[] =>
  cart.map(({ product, part, quantity }) => ({ productKey: productKeyOf(product), part, quantity }));

const toLines = (items: CartLineDto[]): CartLine[] =>
  items.map(({ product, part, quantity }) => ({ product, part, quantity }));

/**
 * After sign-in: add the browser cart to the account, then show the saved cart.
 * On failure the browser cart stays on screen and the status turns "error", so the cart page can offer a retry.
 * Retrying is safe: the merge keeps the larger quantity of each line.
 */
export const loadAccountCart = async (): Promise<void> => {
  const { cart, setStatus, replaceCart } = useCartStore.getState();
  setStatus("loading");
  const merged = await cartApi.mergeCart(toDtos(cart));
  const items = merged ? await cartApi.fetchCart() : null;
  if (!items) {
    setStatus("error");
    return;
  }
  replaceCart(toLines(items));
  setStatus("ready");
};

/** After sign-out: empty the cart so the next visitor on this browser starts clean. */
export const clearAccountCart = (): void => {
  const { replaceCart, setStatus } = useCartStore.getState();
  replaceCart([]);
  setStatus("ready");
};
