import { CartItemDto, CartItemKeyDto, CartLineDto } from "@/lib/dto/cart";

const CART = "/api/cart";

const send = async (url: string, method: string, body?: unknown): Promise<boolean> => {
  const response = await fetch(url, {
    method,
    headers: { "Content-Type": "application/json" },
    body: body === undefined ? undefined : JSON.stringify(body),
  }).catch(() => null);
  return Boolean(response?.ok);
};

export const fetchCart = async (): Promise<CartLineDto[] | null> => {
  const response = await fetch(CART, { cache: "no-store" }).catch(() => null);
  return response?.ok ? response.json() : null;
};

export const addCartItem = (key: CartItemKeyDto) => send(CART, "POST", key);

export const setCartQuantity = (item: CartItemDto) => send(CART, "PATCH", item);

export const removeCartItem = (key: CartItemKeyDto) => send(CART, "DELETE", key);

export const mergeCart = (items: CartItemDto[]) => send(`${CART}/merge`, "POST", items);
