"use client";

import { Product } from "@/lib/productTypes";
import { Currency } from "@/lib/pricing";
import { VEHICLE_MAKES } from "@/data/vehicleMakes";
import useCurrencyStore from "@/store/useCurrencyStore";
import ListingIntro from "./ListingIntro";
import ListingToolbar from "./ListingToolbar";
import ProductGrid from "./ProductGrid";
import CartridgeFacts from "./CartridgeFacts";
import OtherMakes from "./OtherMakes";
import QuoteCta from "./QuoteCta";
import { useProductFilters } from "./useProductFilters";

interface ProductsSectionProps {
  productsData: Product[];
}

/** Everything below a make page's hero: catalogue, cartridge facts, other makes and the quote call to action. */
const ProductsSection = ({ productsData }: ProductsSectionProps) => {
  const currency = useCurrencyStore((state) => state.currency) as Currency;
  const filters = useProductFilters(productsData, currency);
  const brandName = productsData[0]?.brand ?? "";
  const make = VEHICLE_MAKES.find((item) => item.name.toLowerCase() === brandName.toLowerCase());
  const makeName = make?.name ?? brandName;

  return (
    <>
      <section className="relative bg-whiteTwo py-14 dark:bg-blackTwo sm:py-20">
        <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-primary/60 to-transparent" aria-hidden="true" />
        <div className="container mx-auto space-y-10 px-4">
          <ListingIntro makeName={makeName} products={productsData} currency={currency} />
          <ListingToolbar filters={filters} total={productsData.length} />
          <ProductGrid products={filters.results} onClearFilters={filters.clearAll} />
        </div>
      </section>
      <CartridgeFacts />
      <OtherMakes currentSlug={make?.slug ?? ""} />
      <QuoteCta makeName={makeName} />
    </>
  );
};

export default ProductsSection;
