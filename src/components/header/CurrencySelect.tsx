"use client";

import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import useCurrencyStore from "@/store/useCurrencyStore";
import { cn } from "@/lib/utils";

const CURRENCIES = ["USD", "CAD"] as const;

/** Price currency switch; the choice is saved by `useCurrencyStore`. */
const CurrencySelect = ({ className }: { className?: string }) => {
  const currency = useCurrencyStore((state) => state.currency);
  const setCurrency = useCurrencyStore((state) => state.setCurrency);

  return (
    <Select value={currency} onValueChange={setCurrency}>
      <SelectTrigger aria-label="Currency" className={cn("h-9 w-[88px] gap-1 bg-transparent font-sans text-base", className)}>
        <SelectValue />
      </SelectTrigger>
      <SelectContent>
        {CURRENCIES.map((code) => (
          <SelectItem key={code} value={code} className="font-sans">
            {code}
          </SelectItem>
        ))}
      </SelectContent>
    </Select>
  );
};

export default CurrencySelect;
