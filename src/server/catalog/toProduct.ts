import "server-only";
import { productPrices, products } from "@/db/schema";
import { Product } from "@/lib/productTypes";

type ProductRow = typeof products.$inferSelect;
type PriceRow = typeof productPrices.$inferSelect;
type CurrencyPrices = Product["prices"]["usd"];

/** 45200 + "USD" → "$452.00 USD". Missing → "" (the UI treats that side as not sold). */
const formatMoney = (cents: number | null | undefined, currency: string): string =>
  cents === null || cents === undefined ? "" : `$${(cents / 100).toFixed(2)} ${currency}`;

const pricesIn = (rows: PriceRow[], currency: "USD" | "CAD"): CurrencyPrices => {
  const side = (name: "left" | "right") => rows.find((row) => row.currency === currency && row.side === name);
  return {
    leftCurrent: formatMoney(side("left")?.priceCents, currency),
    leftOriginal: formatMoney(side("left")?.originalPriceCents, currency),
    rightCurrent: formatMoney(side("right")?.priceCents, currency),
    rightOriginal: formatMoney(side("right")?.originalPriceCents, currency),
  };
};

/** Maps a database product and its prices to the `Product` shape the UI components use. */
export const toProduct = (row: ProductRow, prices: PriceRow[], makeName: string | null): Product => ({
  key: row.key,
  id: row.number,
  imgPath: row.imagePaths,
  brand: makeName ?? undefined,
  modelName: row.modelName,
  subTitle: row.subtitle ?? "",
  leftPartNumber: row.leftPartNumber ?? "",
  rightPartNumber: row.rightPartNumber ?? "",
  prices: { usd: pricesIn(prices, "USD"), cad: pricesIn(prices, "CAD") },
  description: row.description ?? "",
  category: row.category ?? undefined,
  year: row.yearRange ?? "",
  tag: row.tag ?? "",
});
