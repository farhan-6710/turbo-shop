"use client";

import Phantom from "@/components/shared/Phantom";
import { placeholderProducts } from "@/components/product/placeholderProduct";
import type { CartLine } from "@/store/useCartStore";
import CartLineItem from "./CartLineItem";
import CartSummary from "./CartSummary";

const PLACEHOLDER_LINES: CartLine[] = placeholderProducts(2).map((product) => ({ product, part: "left", quantity: 1 }));

/** Loading state for the cart: its real lines and summary with placeholder parts, under a shimmer. */
const CartSkeleton = () => (
  <Phantom>
    <div className="grid items-start gap-8 lg:grid-cols-[minmax(0,1fr)_24rem]">
      <ul className="space-y-4">
        {PLACEHOLDER_LINES.map((line) => (
          <CartLineItem key={line.product.key} line={line} currency="USD" />
        ))}
      </ul>
      <CartSummary lines={PLACEHOLDER_LINES} currency="USD" />
    </div>
  </Phantom>
);

export default CartSkeleton;
