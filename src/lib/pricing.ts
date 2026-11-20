import { Product } from "@/lib/productTypes";

export type Currency = "USD" | "CAD";
export type PartSide = "left" | "right";

export interface PartOffer {
  side: PartSide;
  label: string;
  partNumber: string;
  current: string;
  original: string;
  currentValue: number;
  originalValue: number | null;
  discountPercent: number;
}

/** "$452.00 USD" → 452. Empty or non-numeric → null. */
export const parsePrice = (price: string | undefined): number | null => {
  const value = Number.parseFloat((price ?? "").replace(/[^0-9.]/g, ""));
  return Number.isFinite(value) ? value : null;
};

const discountOf = (current: number, original: number | null): number =>
  original && original > current ? Math.round(((original - current) / original) * 100) : 0;

/** The parts of a product that have a price in the chosen currency (one or two sides). */
export const getPartOffers = (product: Product, currency: Currency): PartOffer[] => {
  const prices = product.prices[currency === "CAD" ? "cad" : "usd"];
  const sides = [
    { side: "left" as const, current: prices.leftCurrent, original: prices.leftOriginal, partNumber: product.leftPartNumber },
    { side: "right" as const, current: prices.rightCurrent, original: prices.rightOriginal, partNumber: product.rightPartNumber },
  ];
  const priced = sides.filter((part) => parsePrice(part.current) !== null);
  const hasBothSides = priced.length > 1;

  return priced.map((part) => {
    const currentValue = parsePrice(part.current) as number;
    const originalValue = parsePrice(part.original);
    return {
      side: part.side,
      label: hasBothSides ? (part.side === "left" ? "Left part" : "Right part") : "Part",
      partNumber: part.partNumber ?? "",
      current: part.current,
      original: part.original,
      currentValue,
      originalValue,
      discountPercent: discountOf(currentValue, originalValue),
    };
  });
};

/** Lowest current price across a product's parts, for sorting. */
export const lowestPrice = (product: Product, currency: Currency): number =>
  Math.min(...getPartOffers(product, currency).map((offer) => offer.currentValue), Number.POSITIVE_INFINITY);

/** Biggest discount across a product's parts, for sorting and badges. */
export const bestDiscount = (product: Product, currency: Currency): number =>
  Math.max(0, ...getPartOffers(product, currency).map((offer) => offer.discountPercent));

export const firstImage = (product: Product): string =>
  Array.isArray(product.imgPath) ? product.imgPath[0] : product.imgPath;
