"use client";

import Image from "next/image";
import { ArrowUpRight, CalendarRange } from "lucide-react";
import { Dialog, DialogContent, DialogDescription, DialogTitle } from "@/components/ui/dialog";
import { Product } from "@/lib/productTypes";
import { firstImage } from "@/lib/pricing";
import { productPath } from "@/data/vehicleMakes";
import { TransitionLink } from "@/lib/TransitionLink";
import PartOptions from "./PartOptions";

interface QuickViewDialogProps {
  product: Product;
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

/** Product summary with every buyable part, without leaving the listing. */
const QuickViewDialog = ({ product, open, onOpenChange }: QuickViewDialogProps) => (
  <Dialog open={open} onOpenChange={onOpenChange}>
    <DialogContent className="max-h-[92vh] max-w-4xl gap-0 overflow-y-auto p-0 sm:rounded-2xl">
      <div className="grid md:grid-cols-[1fr_1.1fr]">
        <div className="relative flex min-h-64 items-center justify-center overflow-hidden bg-gradient-to-br from-muted to-card p-8">
          <div className="absolute size-3/4 rounded-full bg-primary/20 blur-3xl" aria-hidden="true" />
          <Image
            src={firstImage(product)}
            alt={product.modelName}
            width={480}
            height={360}
            className="relative h-auto w-full max-w-sm object-contain drop-shadow-2xl"
          />
        </div>

        <div className="flex flex-col gap-5 p-6 sm:p-8">
          <div className="space-y-2 pr-6">
            <p className="font-sans text-xs font-semibold uppercase tracking-[0.18em] text-primary">
              {[product.brand, product.category].filter(Boolean).join(" · ")}
            </p>
            <DialogTitle className="text-3xl font-extrabold leading-tight">{product.modelName}</DialogTitle>
            {product.year && (
              <p className="inline-flex items-center gap-1.5 font-sans text-sm text-muted-foreground">
                <CalendarRange className="size-4" aria-hidden="true" />
                Fits {product.year}
              </p>
            )}
          </div>

          {product.description && (
            <DialogDescription className="line-clamp-5 whitespace-pre-line font-serif text-sm leading-relaxed">
              {product.description}
            </DialogDescription>
          )}

          <PartOptions product={product} className="sm:grid-cols-1" />

          {productPath(product) && (
            <TransitionLink
              href={productPath(product) as string}
              className="inline-flex items-center gap-1 self-start font-sans font-semibold text-primary"
            >
              Full product details
              <ArrowUpRight className="size-4" aria-hidden="true" />
            </TransitionLink>
          )}
        </div>
      </div>
    </DialogContent>
  </Dialog>
);

export default QuickViewDialog;
