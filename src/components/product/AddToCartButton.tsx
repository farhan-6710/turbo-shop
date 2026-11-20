"use client";

import { useEffect, useState } from "react";
import { Check, ShoppingCart, Trash2 } from "lucide-react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Tooltip, TooltipContent, TooltipTrigger } from "@/components/ui/tooltip";
import { Product } from "@/lib/productTypes";
import { PartOffer } from "@/lib/pricing";
import { TransitionLink, useTransitionNavigate } from "@/lib/TransitionLink";
import useCartStore from "@/store/useCartStore";
import { cn } from "@/lib/utils";

interface AddToCartButtonProps {
  product: Product;
  offer: PartOffer;
  className?: string;
}

const CART_PATH = "/my-cart";

/** Adds one part to the cart; once added, links to the cart and offers removal. */
const AddToCartButton = ({ product, offer, className }: AddToCartButtonProps) => {
  const [mounted, setMounted] = useState(false);
  const navigate = useTransitionNavigate();
  const addToCart = useCartStore((state) => state.addToCart);
  const removeFromCart = useCartStore((state) => state.removeFromCart);
  const isInCart = useCartStore((state) =>
    state.cart.some(
      (item) => item.product.id === product.id && item.product.modelName === product.modelName && item.part === offer.side
    )
  );

  useEffect(() => setMounted(true), []);

  const add = () => {
    addToCart(product, offer.side);
    toast.success(`${product.modelName} added`, {
      description: `${offer.label} · ${offer.current}`,
      action: { label: "View cart", onClick: () => void navigate(CART_PATH) },
    });
  };

  const remove = () => {
    removeFromCart(product, offer.side);
    toast(`${product.modelName} removed`, {
      description: offer.label,
      action: { label: "Undo", onClick: () => addToCart(product, offer.side) },
    });
  };

  if (!mounted || !isInCart) {
    return (
      <Button onClick={add} disabled={!mounted} className={cn("h-11 flex-1 gap-2 text-base font-semibold", className)}>
        <ShoppingCart aria-hidden="true" />
        Add to cart
      </Button>
    );
  }

  return (
    <div className={cn("flex flex-1 gap-2", className)}>
      <Button asChild variant="outline" className="h-11 flex-1 gap-2 border-emerald-600/40 text-base font-semibold text-emerald-700 hover:text-emerald-700 dark:text-emerald-400">
        <TransitionLink href={CART_PATH}>
          <Check aria-hidden="true" />
          In cart · View
        </TransitionLink>
      </Button>
      <Tooltip>
        <TooltipTrigger asChild>
          <Button variant="outline" size="icon" onClick={remove} className="size-11 hover:border-destructive hover:text-destructive" aria-label={`Remove ${offer.label.toLowerCase()} from cart`}>
            <Trash2 aria-hidden="true" />
          </Button>
        </TooltipTrigger>
        <TooltipContent>Remove from cart</TooltipContent>
      </Tooltip>
    </div>
  );
};

export default AddToCartButton;
