"use client";

import { FormEvent, useState } from "react";
import { BadgeCheck, TicketPercent } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { COUPON_CODE, COUPON_RATE } from "@/lib/cartTotals";

interface CouponFormProps {
  isApplied: boolean;
  onApply: () => void;
  onRemove: () => void;
}

const PERCENT_OFF = Math.round(COUPON_RATE * 100);

/** Coupon field with inline feedback; once applied it shows the code with a remove link. */
const CouponForm = ({ isApplied, onApply, onRemove }: CouponFormProps) => {
  const [code, setCode] = useState("");
  const [error, setError] = useState<string | null>(null);

  const submit = (event: FormEvent) => {
    event.preventDefault();
    if (code.trim().toUpperCase() !== COUPON_CODE) {
      setError("That code isn't valid. Check the spelling and try again.");
      return;
    }
    setError(null);
    onApply();
  };

  if (isApplied) {
    return (
      <div className="flex items-center justify-between gap-3 rounded-xl border border-dashed px-4 py-3">
        <p className="inline-flex items-center gap-2 font-sans text-sm">
          <BadgeCheck className="size-4 text-emerald-600 dark:text-emerald-400" aria-hidden="true" />
          <span className="font-semibold">{COUPON_CODE}</span> · {PERCENT_OFF}% off
        </p>
        <Button variant="link" size="sm" className="h-auto p-0 font-sans" onClick={onRemove}>
          Remove
        </Button>
      </div>
    );
  }

  return (
    <form onSubmit={submit} className="space-y-2" noValidate>
      <Label htmlFor="coupon-code" className="inline-flex items-center gap-2 font-sans">
        <TicketPercent className="size-4 text-muted-foreground" aria-hidden="true" />
        Coupon code
      </Label>
      <div className="flex gap-2">
        <Input
          id="coupon-code"
          value={code}
          onChange={(event) => setCode(event.target.value)}
          placeholder={COUPON_CODE}
          aria-invalid={Boolean(error)}
          aria-describedby="coupon-hint"
          className="h-10 font-sans uppercase"
        />
        <Button type="submit" variant="outline" className="h-10 font-sans">
          Apply
        </Button>
      </div>
      <p id="coupon-hint" className={error ? "font-sans text-sm text-destructive" : "font-sans text-sm text-muted-foreground"}>
        {error ?? `Use ${COUPON_CODE} for ${PERCENT_OFF}% off your parts.`}
      </p>
    </form>
  );
};

export default CouponForm;
