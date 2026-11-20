"use client";

import Phantom from "@/components/shared/Phantom";
import { PLACEHOLDER_PRODUCT } from "@/components/product/placeholderProduct";
import { IMAGES } from "@/constants/images";
import ProductDetails from "./ProductDetails";

/** Loading state for a product page: the real layout with a placeholder product under a shimmer. */
const ProductDetailsSkeleton = () => (
  <Phantom>
    <ProductDetails product={PLACEHOLDER_PRODUCT} images={[IMAGES.products.placeholder]} />
  </Phantom>
);

export default ProductDetailsSkeleton;
