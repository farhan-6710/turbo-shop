"use client";

import Image from "next/image";
import { Hash, Trash2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import ConfirmationModal from "@/components/shared/ConfirmationModal";
import PriceTag from "@/components/product/PriceTag";
import { useCartActions } from "@/hooks/useCartActions";
import { productPath } from "@/lib/catalogTypes";
import { formatAmount, lineOffer } from "@/lib/cartTotals";
import { Currency, firstImage } from "@/lib/pricing";
import { TransitionLink } from "@/lib/TransitionLink";
import type { CartLine } from "@/store/useCartStore";
import QuantityStepper from "./QuantityStepper";

interface CartLineItemProps {
  line: CartLine;
  currency: Currency;
}

const partLabel = (line: CartLine) => (line.part === "left" ? "Left part" : "Right part");

/** One cart line: full-bleed image, product, part number, unit price, quantity, line total and remove. */
const CartLineItem = ({ line, currency }: CartLineItemProps) => {
  const { product, part, quantity } = line;
  const { remove } = useCartActions();
  const offer = lineOffer(line, currency);
  const href = productPath(product);
  const partNumber = part === "left" ? product.leftPartNumber : product.rightPartNumber;

  return (
    <li className="grid overflow-hidden rounded-2xl border bg-card sm:grid-cols-[11rem_minmax(0,1fr)]">
      <div className="relative aspect-[16/10] border-b bg-whiteTwo dark:bg-blackTwo sm:aspect-auto sm:border-b-0 sm:border-r">
        <Image src={firstImage(product)} alt={product.modelName} fill sizes="(min-width: 640px) 11rem, 92vw" className="object-contain drop-shadow-xl" />
      </div>

      <div className="flex min-w-0 flex-col gap-4 p-4 sm:p-5">
        <div className="flex items-start justify-between gap-3">
          <div className="min-w-0 space-y-1.5">
            <p className="font-sans text-xs font-semibold uppercase tracking-[0.18em] text-primary dark:text-neutral-400">
              {[product.brand, partLabel(line)].filter(Boolean).join(" · ")}
            </p>
            <h3 className="line-clamp-2 text-lg font-bold leading-snug sm:text-xl">
              {href ? <TransitionLink href={href}>{product.modelName}</TransitionLink> : product.modelName}
            </h3>
            {partNumber && (
              <p className="inline-flex items-center gap-1 font-mono text-xs text-muted-foreground">
                <Hash className="size-3.5" aria-hidden="true" />
                OEM {partNumber}
              </p>
            )}
          </div>
          <ConfirmationModal
            title="Remove this item?"
            description={`${product.modelName} (${partLabel(line).toLowerCase()}) will be removed from your cart. You can add it again from the product page.`}
            confirmLabel="Remove"
            onConfirm={() => void remove(product, part)}
            trigger={
              <Button variant="ghost" size="icon" className="shrink-0 text-muted-foreground hover:text-destructive" aria-label={`Remove ${product.modelName} from cart`}>
                <Trash2 aria-hidden="true" />
              </Button>
            }
          />
        </div>

        <div className="mt-auto flex flex-wrap items-end justify-between gap-4 border-t border-dashed pt-4">
          <div className="space-y-1">
            <p className="font-sans text-xs uppercase tracking-wide text-muted-foreground">Each</p>
            {offer ? <PriceTag offer={offer} /> : <p className="font-sans text-muted-foreground">Price on request</p>}
          </div>
          <QuantityStepper product={product} part={part} quantity={quantity} />
          <div className="space-y-1 text-right">
            <p className="font-sans text-xs uppercase tracking-wide text-muted-foreground">Line total</p>
            <p className="font-sans text-xl font-bold tabular-nums">{offer ? formatAmount(offer.currentValue * quantity, currency) : "—"}</p>
          </div>
        </div>
      </div>
    </li>
  );
};

export default CartLineItem;
