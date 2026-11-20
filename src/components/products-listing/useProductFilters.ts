"use client";

import { useMemo, useState } from "react";
import { Product } from "@/lib/productTypes";
import { Currency, bestDiscount, lowestPrice } from "@/lib/pricing";

export const SORT_OPTIONS = [
  { value: "featured", label: "Featured" },
  { value: "price-asc", label: "Price: low to high" },
  { value: "price-desc", label: "Price: high to low" },
  { value: "discount", label: "Biggest saving" },
  { value: "name", label: "Name: A to Z" },
] as const;

export type SortValue = (typeof SORT_OPTIONS)[number]["value"];
export const ANY_YEAR = "any";

export interface FacetOption {
  value: string;
  count: number;
}

const facet = (values: (string | undefined)[]): FacetOption[] => {
  const counts = new Map<string, number>();
  values.forEach((value) => value && counts.set(value, (counts.get(value) ?? 0) + 1));
  return [...counts].map(([value, count]) => ({ value, count })).sort((a, b) => a.value.localeCompare(b.value));
};

const compare = (sort: SortValue, currency: Currency) => (a: Product, b: Product) => {
  switch (sort) {
    case "price-asc":
      return lowestPrice(a, currency) - lowestPrice(b, currency);
    case "price-desc":
      return lowestPrice(b, currency) - lowestPrice(a, currency);
    case "discount":
      return bestDiscount(b, currency) - bestDiscount(a, currency);
    case "name":
      return a.modelName.localeCompare(b.modelName);
    default:
      return 0;
  }
};

const matchesQuery = (product: Product, query: string): boolean => {
  if (!query) return true;
  const haystack = [product.modelName, product.category, product.year, product.leftPartNumber, product.rightPartNumber]
    .join(" ")
    .toLowerCase();
  return query.toLowerCase().split(/\s+/).every((word) => haystack.includes(word));
};

/** Search, category, year and sort state for a make's product list. */
export const useProductFilters = (products: Product[], currency: Currency) => {
  const [query, setQuery] = useState("");
  const [categories, setCategories] = useState<string[]>([]);
  const [year, setYear] = useState<string>(ANY_YEAR);
  const [sort, setSort] = useState<SortValue>("featured");

  const categoryOptions = useMemo(() => facet(products.map((product) => product.category)), [products]);
  const yearOptions = useMemo(() => facet(products.map((product) => product.year)), [products]);

  const results = useMemo(
    () =>
      products
        .filter((product) => matchesQuery(product, query.trim()))
        .filter((product) => categories.length === 0 || categories.includes(product.category ?? ""))
        .filter((product) => year === ANY_YEAR || product.year === year)
        .sort(compare(sort, currency)),
    [products, query, categories, year, sort, currency]
  );

  const toggleCategory = (value: string) =>
    setCategories((current) => (current.includes(value) ? current.filter((item) => item !== value) : [...current, value]));

  const clearAll = () => {
    setQuery("");
    setCategories([]);
    setYear(ANY_YEAR);
  };

  const activeCount = categories.length + (year === ANY_YEAR ? 0 : 1) + (query.trim() ? 1 : 0);

  return {
    query, setQuery,
    categories, setCategories, toggleCategory, categoryOptions,
    year, setYear, yearOptions,
    sort, setSort,
    results, activeCount, clearAll,
  };
};

export type ProductFilters = ReturnType<typeof useProductFilters>;
