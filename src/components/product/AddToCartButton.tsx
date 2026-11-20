"use client";

import { Check, ShoppingCart, Trash2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import ConfirmationModal from "@/components/shared/ConfirmationModal";
import { Product } from "@/lib/productTypes";
import { PartOffer } from "@/lib/pricing";
import { TransitionLink } from "@/lib/TransitionLink";
import useCartStore from "@/store/useCartStore";
import { cn } from "@/lib/utils";
import { useMounted } from "@/hooks/useMounted";
import { useCartActions } from "@/hooks/useCartActions";

interface AddToCartButtonProps {
  product: Product;
  offer: PartOffer;
  className?: string;
}

const CART_PATH = "/my-cart";

/** Adds one part to the cart; once added, links to the cart and offers removal (after confirmation). */
const AddToCartButton = ({ product, offer, className }: AddToCartButtonProps) => {
  const mounted = useMounted();
  const { add, remove } = useCartActions();
  const isInCart = useCartStore((state) =>
    state.cart.some(
      (item) => item.product.id === product.id && item.product.modelName === product.modelName && item.part === offer.side
    )
  );

  if (!mounted || !isInCart) {
    return (
      <Button
        onClick={() => void add(product, offer.side, offer.current)}
        disabled={!mounted}
        className={cn("h-11 flex-1 gap-2 text-base font-semibold", className)}
      >
        <ShoppingCart aria-hidden="true" />
        Add to cart
      </Button>
    );
  }

  return (
    <div className={cn("flex flex-1 gap-2", className)}>
      <Button asChild variant="outline" className="h-11 flex-1 gap-2 text-base font-semibold text-emerald-700 hover:text-emerald-700 dark:text-emerald-400">
        <TransitionLink href={CART_PATH}>
          <Check aria-hidden="true" />
          In cart · View
        </TransitionLink>
      </Button>
      <ConfirmationModal
        title="Remove from cart?"
        description={`${product.modelName} (${offer.label.toLowerCase()}) will be removed from your cart.`}
        confirmLabel="Remove"
        onConfirm={() => void remove(product, offer.side)}
        trigger={
          <Button variant="outline" size="icon" className="size-11 hover:text-destructive" aria-label={`Remove ${product.modelName} from cart`}>
            <Trash2 aria-hidden="true" />
          </Button>
        }
      />
    </div>
  );
};

export default AddToCartButton;
