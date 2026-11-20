import { Currency, PartOffer, getPartOffers } from "@/lib/pricing";
import type { CartLine } from "@/store/useCartStore";

export const COUPON_CODE = "TURBOSHOP10";
export const COUPON_RATE = 0.1;
const DELIVERY_CHARGE: Record<Currency, number> = { USD: 5, CAD: 8 };

export interface CartTotals {
  itemCount: number;
  subtotal: number;
  delivery: number;
  discount: number;
  total: number;
}

/** The priced part a cart line refers to, or null when that part has no price in this currency. */
export const lineOffer = (line: CartLine, currency: Currency): PartOffer | null =>
  getPartOffers(line.product, currency).find((offer) => offer.side === line.part) ?? null;

/** Subtotal, delivery (none for an empty cart), coupon discount on the subtotal, and the total. */
export const cartTotals = (lines: CartLine[], currency: Currency, couponApplied: boolean): CartTotals => {
  const subtotal = lines.reduce((sum, line) => sum + (lineOffer(line, currency)?.currentValue ?? 0) * line.quantity, 0);
  const itemCount = lines.reduce((sum, line) => sum + line.quantity, 0);
  const delivery = lines.length > 0 ? DELIVERY_CHARGE[currency] : 0;
  const discount = couponApplied ? subtotal * COUPON_RATE : 0;
  return { itemCount, subtotal, delivery, discount, total: subtotal + delivery - discount };
};

/** 452 → "$452.00 USD". */
export const formatAmount = (value: number, currency: Currency): string => `$${value.toFixed(2)} ${currency}`;
