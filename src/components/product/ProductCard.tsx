"use client";

import { useState } from "react";
import Image from "next/image";
import { ArrowUpRight, CalendarRange, Eye, Hash } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { ToggleGroup, ToggleGroupItem } from "@/components/ui/toggle-group";
import { Tooltip, TooltipContent, TooltipTrigger } from "@/components/ui/tooltip";
import { Product } from "@/lib/productTypes";
import { Currency, PartSide, bestDiscount, firstImage, getPartOffers } from "@/lib/pricing";
import { productPath } from "@/data/vehicleMakes";
import { TransitionLink } from "@/lib/TransitionLink";
import useCurrencyStore from "@/store/useCurrencyStore";
import PriceTag from "./PriceTag";
import AddToCartButton from "./AddToCartButton";
import QuickViewDialog from "./QuickViewDialog";

interface ProductCardProps {
  product: Product;
  priority?: boolean;
}

/** Wraps the image in a link to the detail page when the product has one. */
const MaybeLink = ({ href, label, children }: { href: string | null; label: string; children: React.ReactNode }) =>
  href ? (
    <TransitionLink href={href} aria-label={label} className="absolute inset-0">
      {children}
    </TransitionLink>
  ) : (
    <div className="absolute inset-0">{children}</div>
  );

const ProductCard = ({ product, priority = false }: ProductCardProps) => {
  const currency = useCurrencyStore((state) => state.currency) as Currency;
  const offers = getPartOffers(product, currency);
  const [side, setSide] = useState<PartSide>(offers[0]?.side ?? "left");
  const [quickViewOpen, setQuickViewOpen] = useState(false);
  const offer = offers.find((item) => item.side === side) ?? offers[0];
  const discount = bestDiscount(product, currency);
  const href = productPath(product);

  return (
    <article className="group relative flex flex-col overflow-hidden rounded-xl border bg-card transition duration-300 hover:-translate-y-1 hover:shadow-xl dark:hover:shadow-dark">
      <div className="relative m-3 mb-0 aspect-[4/3] overflow-hidden rounded-lg border bg-whiteTwo dark:bg-blackTwo">
        <MaybeLink href={href} label={product.modelName}>
          <Image
            src={firstImage(product)}
            alt={product.modelName}
            fill
            sizes="(min-width: 1280px) 20rem, (min-width: 1024px) 30vw, (min-width: 640px) 45vw, 92vw"
            priority={priority}
            className="object-contain p-4 drop-shadow-xl transition duration-500 group-hover:scale-105"
          />
        </MaybeLink>

        <div className="pointer-events-none absolute left-3 top-3 flex flex-wrap gap-1.5">
          {discount > 0 && <Badge className="rounded-md font-sans shadow-none">−{discount}%</Badge>}
          {product.tag && (
            <Badge variant="outline" className="rounded-md bg-background/80 font-sans capitalize backdrop-blur">
              {product.tag}
            </Badge>
          )}
        </div>

        <Tooltip>
          <TooltipTrigger asChild>
            <Button
              variant="secondary"
              size="icon"
              onClick={() => setQuickViewOpen(true)}
              aria-label={`Quick view ${product.modelName}`}
              className="absolute right-3 top-3 rounded-full bg-background/85 shadow-md backdrop-blur transition sm:translate-y-1 sm:opacity-0 sm:group-hover:translate-y-0 sm:group-hover:opacity-100 focus-visible:opacity-100"
            >
              <Eye aria-hidden="true" />
            </Button>
          </TooltipTrigger>
          <TooltipContent>Quick view</TooltipContent>
        </Tooltip>
      </div>

      <div className="flex flex-1 flex-col gap-4 p-4 pt-4">
        <div className="space-y-1.5">
          <p className="font-sans text-xs font-semibold uppercase tracking-[0.18em] text-primary dark:text-neutral-400">
            {[product.brand, product.category].filter(Boolean).join(" · ")}
          </p>
          <h3 className="line-clamp-2 text-lg font-bold leading-snug">
            {href ? <TransitionLink href={href}>{product.modelName}</TransitionLink> : product.modelName}
          </h3>
          <div className="flex flex-wrap gap-x-4 gap-y-1 font-sans text-sm text-muted-foreground">
            {product.year && (
              <span className="inline-flex items-center gap-1.5">
                <CalendarRange className="size-4" aria-hidden="true" />
                {product.year}
              </span>
            )}
            {offer?.partNumber && (
              <span className="inline-flex items-center gap-1 font-mono text-xs">
                <Hash className="size-3.5" aria-hidden="true" />
                {offer.partNumber}
              </span>
            )}
          </div>
        </div>

        <div className="mt-auto space-y-4 border-t border-dashed pt-4">
          {offers.length > 1 && (
            <ToggleGroup
              type="single"
              value={side}
              onValueChange={(value) => value && setSide(value as PartSide)}
              className="grid grid-cols-2 gap-1 rounded-lg bg-muted p-1"
              aria-label="Choose part"
            >
              {offers.map((item) => (
                <ToggleGroupItem key={item.side} value={item.side} className="h-8 font-sans text-sm data-[state=on]:bg-background data-[state=on]:text-foreground data-[state=on]:shadow-sm">
                  {item.label}
                </ToggleGroupItem>
              ))}
            </ToggleGroup>
          )}

          {offer ? <PriceTag offer={offer} /> : <p className="font-sans text-muted-foreground">Price on request</p>}

          <div className="flex gap-2">
            {offer && <AddToCartButton product={product} offer={offer} />}
            {href && (
              <Tooltip>
                <TooltipTrigger asChild>
                  <Button asChild variant="outline" size="icon" className="size-11 shrink-0">
                    <TransitionLink href={href} aria-label={`View ${product.modelName} details`}>
                      <ArrowUpRight aria-hidden="true" />
                    </TransitionLink>
                  </Button>
                </TooltipTrigger>
                <TooltipContent>View details</TooltipContent>
              </Tooltip>
            )}
          </div>
        </div>
      </div>

      <QuickViewDialog product={product} open={quickViewOpen} onOpenChange={setQuickViewOpen} />
    </article>
  );
};

export default ProductCard;
