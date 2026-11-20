"use client";

import { ArrowUpDown, CalendarRange, Search, X } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import CategoryFilter from "./CategoryFilter";
import ActiveFilters from "./ActiveFilters";
import { ANY_YEAR, ProductFilters, SORT_OPTIONS, SortValue } from "./useProductFilters";

interface ListingToolbarProps {
  filters: ProductFilters;
  total: number;
}

const TRIGGER = "h-11 w-full gap-2 rounded-xl bg-background px-4 font-sans text-base sm:w-auto sm:min-w-[11rem]";

/** Search, model, year and sort controls plus the active-filter row. */
const ListingToolbar = ({ filters, total }: ListingToolbarProps) => (
  <div className="space-y-4 rounded-2xl border bg-card/80 p-3 shadow-sm backdrop-blur sm:p-4">
    <div className="flex flex-col gap-3 lg:flex-row lg:items-center">
      <div className="relative flex-1">
        <Search className="pointer-events-none absolute left-4 top-1/2 size-5 -translate-y-1/2 text-muted-foreground" aria-hidden="true" />
        <Input
          value={filters.query}
          onChange={(event) => filters.setQuery(event.target.value)}
          placeholder="Search by model, engine, year or part number"
          aria-label="Search products"
          className="h-11 rounded-xl bg-background pl-12 pr-10 font-sans text-base"
        />
        {filters.query && (
          <Button variant="ghost" size="icon" onClick={() => filters.setQuery("")} aria-label="Clear search" className="absolute right-1 top-1/2 size-9 -translate-y-1/2 rounded-lg">
            <X aria-hidden="true" />
          </Button>
        )}
      </div>

      <div className="grid grid-cols-2 gap-2 sm:flex sm:flex-wrap [&>*:last-child:nth-child(odd)]:col-span-2">
        {filters.categoryOptions.length > 1 && (
          <CategoryFilter
            options={filters.categoryOptions}
            selected={filters.categories}
            onToggle={filters.toggleCategory}
            onClear={() => filters.setCategories([])}
          />
        )}

        {filters.yearOptions.length > 0 && (
          <Select value={filters.year} onValueChange={filters.setYear}>
            <SelectTrigger className={TRIGGER} aria-label="Filter by year">
              <CalendarRange className="size-4 shrink-0 text-primary" aria-hidden="true" />
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value={ANY_YEAR}>Any year</SelectItem>
              {filters.yearOptions.map((option) => (
                <SelectItem key={option.value} value={option.value}>
                  {option.value} ({option.count})
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        )}

        <Select value={filters.sort} onValueChange={(value) => filters.setSort(value as SortValue)}>
          <SelectTrigger className={TRIGGER} aria-label="Sort products">
            <ArrowUpDown className="size-4 shrink-0 text-primary" aria-hidden="true" />
            <SelectValue />
          </SelectTrigger>
          <SelectContent align="end">
            {SORT_OPTIONS.map((option) => (
              <SelectItem key={option.value} value={option.value}>
                {option.label}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>
    </div>

    <ActiveFilters filters={filters} total={total} />
  </div>
);

export default ListingToolbar;
