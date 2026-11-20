"use client";

import { useEffect, useRef } from "react";
import { authClient } from "@/lib/auth/client";
import { findProduct, productKeyOf } from "@/data/catalogue";
import { CartItemDto } from "@/lib/dto/cart";
import * as cartApi from "@/services/cartApi";
import useCartStore, { CartLine } from "@/store/useCartStore";

const toDtos = (cart: CartLine[]): CartItemDto[] =>
  cart.map(({ product, part, quantity }) => ({ productKey: productKeyOf(product), part, quantity }));

const toLines = (items: CartItemDto[]): CartLine[] =>
  items.flatMap((item) => {
    const product = findProduct(item.productKey);
    return product ? [{ product, part: item.part, quantity: item.quantity }] : [];
  });

/** On sign-in: add the browser cart to the account, then show the saved cart. */
const loadAccountCart = async () => {
  await cartApi.mergeCart(toDtos(useCartStore.getState().cart));
  const items = await cartApi.fetchCart();
  if (items) useCartStore.getState().replaceCart(toLines(items));
};

/** On sign-out: empty the cart so the next visitor on this browser starts clean. */
const clearCart = () => useCartStore.getState().replaceCart([]);

/** Keeps the cart in step with the session. Renders nothing; mounted once in the root layout. */
const CartSync = () => {
  const { data: session, isPending } = authClient.useSession();
  const userId = session?.user?.id ?? null;
  const previous = useRef<string | null | undefined>(undefined);

  useEffect(() => {
    if (isPending || previous.current === userId) return;
    const wasSignedIn = Boolean(previous.current);
    previous.current = userId;
    if (userId) void loadAccountCart();
    else if (wasSignedIn) clearCart();
  }, [userId, isPending]);

  return null;
};

export default CartSync;
