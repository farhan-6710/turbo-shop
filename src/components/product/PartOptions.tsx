"use client";

import { Hash } from "lucide-react";
import { Product } from "@/lib/productTypes";
import { Currency, getPartOffers } from "@/lib/pricing";
import useCurrencyStore from "@/store/useCurrencyStore";
import PriceTag from "./PriceTag";
import AddToCartButton from "./AddToCartButton";
import { cn } from "@/lib/utils";

interface PartOptionsProps {
  product: Product;
  className?: string;
}

/** Every buyable part of a product (left/right or single cartridge) with price, OEM number and cart action. */
const PartOptions = ({ product, className }: PartOptionsProps) => {
  const currency = useCurrencyStore((state) => state.currency) as Currency;
  const offers = getPartOffers(product, currency);

  if (offers.length === 0) {
    return <p className="text-muted-foreground">Price on request. Call us for a quote.</p>;
  }

  return (
    <div className={cn("grid gap-3", offers.length > 1 && "sm:grid-cols-2", className)}>
      {offers.map((offer) => (
        <div key={offer.side} className="flex flex-col gap-4 rounded-xl border bg-card p-5">
          <div className="flex items-center justify-between gap-2">
            <span className="font-sans text-sm font-semibold uppercase tracking-wider text-primary">{offer.label}</span>
            {offer.partNumber && (
              <span className="inline-flex items-center gap-1 rounded-md bg-muted px-2 py-0.5 font-mono text-xs text-muted-foreground">
                <Hash className="size-3" aria-hidden="true" />
                {offer.partNumber}
              </span>
            )}
          </div>
          <PriceTag offer={offer} />
          <AddToCartButton product={product} offer={offer} />
        </div>
      ))}
    </div>
  );
};

export default PartOptions;
