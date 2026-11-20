"use client";

import { Product } from "@/lib/productTypes";
import { PartSide } from "@/lib/pricing";
import { authClient } from "@/lib/auth/client";
import { productKeyOf } from "@/lib/catalogTypes";
import * as cartApi from "@/services/cartApi";
import useCartStore from "@/store/useCartStore";
import { useToast } from "./useToast";

interface CartChange {
  pending: string;
  success: string;
  failure: string;
  description?: string;
  /** Saves the change for a signed-in user. Guests skip it; their cart lives in the browser. */
  save: () => Promise<boolean>;
  /** Updates the cart on screen once the change is saved. */
  apply: () => void;
}

const sideLabel = (side: PartSide) => (side === "left" ? "Left part" : "Right part");

/** Cart create, update and delete with a toast for each; writes to the database when signed in. */
export const useCartActions = () => {
  const toast = useToast();
  const { data: session } = authClient.useSession();
  const signedIn = Boolean(session?.user);
  const { addToCart, removeFromCart, increaseQuantity, decreaseQuantity } = useCartStore();

  const run = async (change: CartChange) => {
    const id = toast({ type: "pending", title: change.pending });
    const saved = signedIn ? await change.save() : true;
    if (!saved) {
      toast({ id, type: "failure", title: change.failure, description: "Please try again." });
      return;
    }
    change.apply();
    toast({ id, type: "success", title: change.success, description: change.description });
  };

  const add = (product: Product, side: PartSide, price: string) =>
    run({
      pending: `Adding ${product.modelName}…`,
      success: `${product.modelName} added to cart`,
      failure: `Couldn't add ${product.modelName}`,
      description: `${sideLabel(side)} · ${price}`,
      save: () => cartApi.addCartItem({ productKey: productKeyOf(product), part: side }),
      apply: () => addToCart(product, side),
    });

  const remove = (product: Product, side: PartSide) =>
    run({
      pending: `Removing ${product.modelName}…`,
      success: `${product.modelName} removed from cart`,
      failure: `Couldn't remove ${product.modelName}`,
      save: () => cartApi.removeCartItem({ productKey: productKeyOf(product), part: side }),
      apply: () => removeFromCart(product, side),
    });

  const setQuantity = (product: Product, side: PartSide, quantity: number, apply: () => void) =>
    run({
      pending: `Updating ${product.modelName}…`,
      success: `${product.modelName}: quantity ${quantity}`,
      failure: `Couldn't update ${product.modelName}`,
      save: () => cartApi.setCartQuantity({ productKey: productKeyOf(product), part: side, quantity }),
      apply,
    });

  const increase = (product: Product, side: PartSide, quantity: number) =>
    setQuantity(product, side, quantity + 1, () => increaseQuantity(product, side));

  const decrease = (product: Product, side: PartSide, quantity: number) =>
    setQuantity(product, side, quantity - 1, () => decreaseQuantity(product, side));

  return { add, remove, increase, decrease };
};
