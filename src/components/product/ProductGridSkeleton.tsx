"use client";

import ProductCard from "@/components/product/ProductCard";
import Phantom from "@/components/shared/Phantom";
import { placeholderProducts } from "./placeholderProduct";

const DEFAULT_CARDS = 8;

/** Loading state for a product grid: real cards with placeholder data under a shimmer. */
const ProductGridSkeleton = ({ count = DEFAULT_CARDS }: { count?: number }) => (
  <Phantom>
    <ul className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
      {placeholderProducts(count).map((product) => (
        <li key={product.key} className="flex [&>article]:w-full">
          <ProductCard product={product} />
        </li>
      ))}
    </ul>
  </Phantom>
);

export default ProductGridSkeleton;
