"use client";

import Phantom from "@/components/shared/Phantom";
import ProductGridSkeleton from "@/components/product/ProductGridSkeleton";
import { placeholderProducts } from "@/components/product/placeholderProduct";
import ListingIntro from "./ListingIntro";

/** Loading state for a make page, shaped like its hero, catalogue intro, toolbar and grid. */
const MakePageSkeleton = () => (
  <Phantom>
    <section className="border-b bg-whiteOne px-6 py-12 dark:bg-blackOne md:px-12">
      <p className="text-sm uppercase">Home / make-products</p>
      <h1 className="mt-4 text-2xl font-bold sm:text-5xl md:text-7xl">SHOP MAKE PRODUCTS</h1>
    </section>
    <section className="border-t bg-whiteTwo py-14 dark:bg-blackTwo sm:py-20">
      <div className="container mx-auto space-y-10 px-4">
        <ListingIntro makeName="Make" products={placeholderProducts(4)} currency="USD" />
        <div className="h-28 rounded-2xl border bg-card sm:h-20" />
        <ProductGridSkeleton />
      </div>
    </section>
  </Phantom>
);

export default MakePageSkeleton;
