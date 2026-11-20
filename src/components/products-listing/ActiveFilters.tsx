"use client";

import { X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { ANY_YEAR, ProductFilters } from "./useProductFilters";

interface ActiveFiltersProps {
  filters: ProductFilters;
  total: number;
}

interface Chip {
  key: string;
  label: string;
  onRemove: () => void;
}

const buildChips = (filters: ProductFilters): Chip[] => [
  ...(filters.query.trim() ? [{ key: "query", label: `“${filters.query.trim()}”`, onRemove: () => filters.setQuery("") }] : []),
  ...filters.categories.map((category) => ({
    key: `category-${category}`,
    label: category,
    onRemove: () => filters.toggleCategory(category),
  })),
  ...(filters.year !== ANY_YEAR ? [{ key: "year", label: filters.year, onRemove: () => filters.setYear(ANY_YEAR) }] : []),
];

/** Result count, removable chips for each active filter, and "Clear all". */
const ActiveFilters = ({ filters, total }: ActiveFiltersProps) => {
  const chips = buildChips(filters);

  return (
    <div className="flex flex-wrap items-center gap-2 px-1 font-sans text-sm" aria-live="polite">
      <span className="mr-1 text-muted-foreground">
        Showing <strong className="text-foreground">{filters.results.length}</strong> of {total}
      </span>
      {chips.map((chip) => (
        <button
          key={chip.key}
          onClick={chip.onRemove}
          className="inline-flex items-center gap-1.5 rounded-full border border-primary/40 bg-accent px-3 py-1 text-accent-foreground transition hover:border-primary"
          aria-label={`Remove filter ${chip.label}`}
        >
          {chip.label}
          <X className="size-3.5" aria-hidden="true" />
        </button>
      ))}
      {chips.length > 1 && (
        <Button variant="link" size="sm" onClick={filters.clearAll} className="h-auto px-1 font-semibold">
          Clear all
        </Button>
      )}
    </div>
  );
};

export default ActiveFilters;
