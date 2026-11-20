"use client";

import { Product } from "@/lib/productTypes";
import { Currency } from "@/lib/pricing";
import { MakeSummary } from "@/lib/catalogTypes";
import useCurrencyStore from "@/store/useCurrencyStore";
import ListingIntro from "./ListingIntro";
import ListingToolbar from "./ListingToolbar";
import ProductGrid from "./ProductGrid";
import CartridgeFacts from "./CartridgeFacts";
import OtherMakes from "./OtherMakes";
import QuoteCta from "./QuoteCta";
import EmptyCatalogue from "./EmptyCatalogue";
import { useProductFilters } from "./useProductFilters";

interface ProductsSectionProps {
  make: MakeSummary;
  productsData: Product[];
}

/** Everything below a make page's hero: catalogue, cartridge facts, other makes and the quote call to action. */
const ProductsSection = ({ make, productsData }: ProductsSectionProps) => {
  const currency = useCurrencyStore((state) => state.currency) as Currency;
  const filters = useProductFilters(productsData, currency);
  const makeName = make.name;

  return (
    <>
      <section className="relative border-t bg-whiteTwo py-14 dark:bg-blackTwo sm:py-20">
        <div className="container mx-auto space-y-10 px-4">
          {productsData.length === 0 ? (
            <EmptyCatalogue makeName={makeName} />
          ) : (
            <>
              <ListingIntro makeName={makeName} products={productsData} currency={currency} />
              <ListingToolbar filters={filters} total={productsData.length} />
              <ProductGrid products={filters.results} onClearFilters={filters.clearAll} />
            </>
          )}
        </div>
      </section>
      <CartridgeFacts />
      <OtherMakes currentSlug={make.slug} />
      <QuoteCta makeName={makeName} />
    </>
  );
};

export default ProductsSection;
