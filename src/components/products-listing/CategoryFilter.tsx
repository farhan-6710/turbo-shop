"use client";

import { ChevronDown, SlidersHorizontal } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import {
  Command,
  CommandEmpty,
  CommandGroup,
  CommandInput,
  CommandItem,
  CommandList,
  CommandSeparator,
} from "@/components/ui/command";
import { FacetOption } from "./useProductFilters";

const SEARCH_THRESHOLD = 6;

interface CategoryFilterProps {
  options: FacetOption[];
  selected: string[];
  onToggle: (value: string) => void;
  onClear: () => void;
}

/** Multi-select model / engine filter with counts. */
const CategoryFilter = ({ options, selected, onToggle, onClear }: CategoryFilterProps) => (
  <Popover>
    <PopoverTrigger asChild>
      <Button variant="outline" className="h-11 w-full gap-2 rounded-xl bg-background px-4 font-sans text-base sm:w-auto">
        <SlidersHorizontal className="text-primary" aria-hidden="true" />
        Model
        {selected.length > 0 && (
          <span className="grid size-5 place-items-center rounded-full bg-primary text-xs font-bold text-primary-foreground">
            {selected.length}
          </span>
        )}
        <ChevronDown className="opacity-60" aria-hidden="true" />
      </Button>
    </PopoverTrigger>
    <PopoverContent align="start" className="w-72 p-0">
      <Command>
        {options.length > SEARCH_THRESHOLD && <CommandInput placeholder="Search models" />}
        <CommandList>
          <CommandEmpty>No model found.</CommandEmpty>
          <CommandGroup heading="Model / engine">
            {options.map((option) => {
              const checked = selected.includes(option.value);
              return (
                <CommandItem key={option.value} value={option.value} onSelect={() => onToggle(option.value)} className="cursor-pointer gap-3 font-sans">
                  <Checkbox checked={checked} aria-hidden="true" tabIndex={-1} className="pointer-events-none" />
                  <span className="flex-1 truncate">{option.value}</span>
                  <span className="text-xs tabular-nums text-muted-foreground">{option.count}</span>
                </CommandItem>
              );
            })}
          </CommandGroup>
          {selected.length > 0 && (
            <>
              <CommandSeparator />
              <CommandGroup>
                <CommandItem onSelect={onClear} className="cursor-pointer justify-center font-sans font-semibold text-primary">
                  Clear model filter
                </CommandItem>
              </CommandGroup>
            </>
          )}
        </CommandList>
      </Command>
    </PopoverContent>
  </Popover>
);

export default CategoryFilter;
