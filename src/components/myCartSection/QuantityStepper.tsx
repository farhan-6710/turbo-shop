"use client";

import { useState } from "react";
import { Minus, Plus } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useCartActions } from "@/hooks/useCartActions";
import { MAX_QUANTITY } from "@/lib/dto/cart";
import { PartSide } from "@/lib/pricing";
import { Product } from "@/lib/productTypes";

interface QuantityStepperProps {
  product: Product;
  part: PartSide;
  quantity: number;
}

/** − quantity + for one cart line. Buttons lock while a change saves, so clicks never race. */
const QuantityStepper = ({ product, part, quantity }: QuantityStepperProps) => {
  const { increase, decrease } = useCartActions();
  const [isSaving, setIsSaving] = useState(false);

  const change = async (step: typeof increase) => {
    setIsSaving(true);
    await step(product, part, quantity);
    setIsSaving(false);
  };

  return (
    <div className="inline-flex items-center gap-1 rounded-xl border bg-whiteTwo p-1 dark:bg-blackTwo" role="group" aria-label={`Quantity of ${product.modelName}`}>
      <Button
        variant="outline"
        size="icon"
        className="size-9"
        onClick={() => void change(decrease)}
        disabled={isSaving || quantity <= 1}
        aria-label="Decrease quantity"
      >
        <Minus aria-hidden="true" />
      </Button>
      <output className="min-w-10 text-center font-sans text-base font-bold tabular-nums" aria-live="polite">
        {quantity}
      </output>
      <Button
        variant="outline"
        size="icon"
        className="size-9"
        onClick={() => void change(increase)}
        disabled={isSaving || quantity >= MAX_QUANTITY}
        aria-label="Increase quantity"
      >
        <Plus aria-hidden="true" />
      </Button>
    </div>
  );
};

export default QuantityStepper;
