"use client";

import { useState } from "react";
import Image from "next/image";
import { Phone } from "lucide-react";
import { Button } from "@/components/ui/button";
import { IMAGES } from "@/constants/images";
import { telHref } from "@/constants/brand";
import { cartTotals, formatAmount } from "@/lib/cartTotals";
import { Currency } from "@/lib/pricing";
import type { CartLine } from "@/store/useCartStore";
import CouponForm from "./CouponForm";

interface CartSummaryProps {
  lines: CartLine[];
  currency: Currency;
}

const Row = ({ label, value, className }: { label: string; value: string; className?: string }) => (
  <div className={`flex items-baseline justify-between gap-4 font-sans ${className ?? ""}`}>
    <dt className="text-muted-foreground">{label}</dt>
    <dd className="font-semibold tabular-nums">{value}</dd>
  </div>
);

/** Order summary: totals, coupon, and how to buy (by phone; there is no online checkout yet). */
const CartSummary = ({ lines, currency }: CartSummaryProps) => {
  const [couponApplied, setCouponApplied] = useState(false);
  const totals = cartTotals(lines, currency, couponApplied);

  return (
    <aside className="overflow-hidden rounded-2xl border bg-card lg:sticky lg:top-28" aria-labelledby="order-summary-heading">
      <div className="flex items-baseline justify-between gap-3 border-b px-5 py-4">
        <h2 id="order-summary-heading" className="text-2xl font-bold">Order summary</h2>
        <p className="font-sans text-sm text-muted-foreground">
          {totals.itemCount} {totals.itemCount === 1 ? "item" : "items"}
        </p>
      </div>

      <dl className="space-y-3 px-5 py-5">
        <Row label="Subtotal" value={formatAmount(totals.subtotal, currency)} />
        <Row label="Delivery" value={formatAmount(totals.delivery, currency)} />
        {totals.discount > 0 && (
          <Row label="Coupon discount" value={`−${formatAmount(totals.discount, currency)}`} className="[&>dd]:text-emerald-600 dark:[&>dd]:text-emerald-400" />
        )}
        <div className="flex items-baseline justify-between gap-4 border-t pt-4">
          <dt className="text-lg font-bold">Total</dt>
          <dd className="font-sans text-2xl font-bold tabular-nums">{formatAmount(totals.total, currency)}</dd>
        </div>
      </dl>

      <div className="border-t px-5 py-5">
        <CouponForm isApplied={couponApplied} onApply={() => setCouponApplied(true)} onRemove={() => setCouponApplied(false)} />
      </div>

      <div className="space-y-4 border-t bg-whiteTwo px-5 py-5 dark:bg-blackTwo">
        <Button asChild size="lg" className="h-12 w-full font-sans text-base font-semibold">
          <a href={telHref}>
            <Phone className="size-4" aria-hidden="true" />
            Call to buy now
          </a>
        </Button>
        <p className="text-center font-sans text-sm text-muted-foreground">Call us to place the order. We accept:</p>
        <Image src={IMAGES.payments.cards} alt="Accepted payment methods: PayPal, Mastercard, Visa, Apple Pay, Google Pay and more" width={500} height={300} className="mx-auto h-auto w-full max-w-xs" />
      </div>
    </aside>
  );
};

export default CartSummary;
