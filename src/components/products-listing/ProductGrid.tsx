"use client";

import { AnimatePresence, motion } from "framer-motion";
import { SearchX } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Product } from "@/lib/productTypes";
import ProductCard from "@/components/product/ProductCard";
import EmptyState from "@/components/shared/EmptyState";

interface ProductGridProps {
  products: Product[];
  onClearFilters: () => void;
}

const PRIORITY_IMAGES = 4;

/** Responsive card grid; cards fade and reflow as filters change. */
const ProductGrid = ({ products, onClearFilters }: ProductGridProps) => {
  if (products.length === 0) {
    return (
      <EmptyState
        icon={SearchX}
        title="No turbos match those filters"
        description="Try another model or year, or clear the filters to see the whole catalogue."
        action={<Button onClick={onClearFilters} className="font-sans">Clear filters</Button>}
      />
    );
  }

  return (
    <motion.ul layout className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
      <AnimatePresence mode="popLayout">
        {products.map((product, index) => (
          <motion.li
            key={product.id}
            layout
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96 }}
            transition={{ duration: 0.35, delay: Math.min(index, 8) * 0.04 }}
            className="flex"
          >
            <div className="w-full [&>article]:h-full">
              <ProductCard product={product} priority={index < PRIORITY_IMAGES} />
            </div>
          </motion.li>
        ))}
      </AnimatePresence>
    </motion.ul>
  );
};

export default ProductGrid;
