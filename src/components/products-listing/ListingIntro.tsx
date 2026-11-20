"use client";

import { Product } from "@/lib/productTypes";
import { Currency, bestDiscount, getPartOffers } from "@/lib/pricing";

interface ListingIntroProps {
  makeName: string;
  products: Product[];
  currency: Currency;
}

interface Stat {
  value: string;
  label: string;
}

const buildStats = (products: Product[], currency: Currency): Stat[] => {
  const models = new Set(products.map((product) => product.category).filter(Boolean)).size;
  const offers = products.flatMap((product) => getPartOffers(product, currency));
  const lowest = offers.reduce<(typeof offers)[number] | null>((min, offer) => (!min || offer.currentValue < min.currentValue ? offer : min), null);
  const topSaving = Math.max(0, ...products.map((product) => bestDiscount(product, currency)));

  return [
    { value: String(products.length), label: products.length === 1 ? "Product" : "Products" },
    { value: String(models), label: models === 1 ? "Model / engine" : "Models / engines" },
    ...(lowest ? [{ value: lowest.current.replace(/\s*(USD|CAD)$/, ""), label: `Starting price, ${currency}` }] : []),
    ...(topSaving > 0 ? [{ value: `${topSaving}%`, label: "Best saving" }] : []),
  ];
};

/** Section heading for a make's catalogue with live figures from its product data. */
const ListingIntro = ({ makeName, products, currency }: ListingIntroProps) => {
  const stats = buildStats(products, currency);

  return (
    <div className="grid items-end gap-8 lg:grid-cols-[1.2fr_1fr]">
      <div className="space-y-3">
        <p className="inline-flex items-center gap-2 font-sans text-sm font-semibold uppercase tracking-[0.2em] text-primary dark:text-neutral-400">
          <span className="h-px w-8 bg-primary dark:bg-neutral-600" aria-hidden="true" />
          {makeName} catalogue
        </p>
        <h2 className="text-4xl font-extrabold leading-tight sm:text-5xl">
          Turbos &amp; cartridges built for your <span className="text-glow">{makeName}</span>
        </h2>
      </div>

      <dl className="grid grid-cols-2 gap-px overflow-hidden rounded-2xl border bg-border sm:grid-cols-4 lg:grid-cols-2 xl:grid-cols-4">
        {stats.map((stat) => (
          <div key={stat.label} className="flex flex-col-reverse bg-card px-4 py-4">
            <dt className="font-sans text-xs uppercase tracking-wider text-muted-foreground">{stat.label}</dt>
            <dd className="font-display text-3xl font-extrabold text-foreground">{stat.value}</dd>
          </div>
        ))}
      </dl>
    </div>
  );
};

export default ListingIntro;
