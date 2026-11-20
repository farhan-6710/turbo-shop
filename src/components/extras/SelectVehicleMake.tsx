"use client";

import { useState } from "react";
import { usePathname } from "next/navigation";
import { CarFront, Check, ChevronRight, Search } from "lucide-react";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import {
  Command,
  CommandEmpty,
  CommandGroup,
  CommandInput,
  CommandItem,
  CommandList,
} from "@/components/ui/command";
import { useMakes } from "@/components/providers/CatalogProvider";
import { IMAGES } from "@/constants/images";
import { useTransitionNavigate } from "@/lib/TransitionLink";
import { cn } from "@/lib/utils";
import { useMounted } from "@/hooks/useMounted";

/** Floating "Select vehicle make" tab that opens a searchable make picker. */
export function SelectVehicleMake() {
  const [open, setOpen] = useState(false);
  const mounted = useMounted();
  const makes = useMakes();
  const totalProducts = makes.reduce((sum, make) => sum + make.productCount, 0);
  const pathname = usePathname();
  const navigate = useTransitionNavigate();

  if (!mounted) return null;

  const tabTop = pathname === "/" ? "top-[155px]" : "top-[265px]";

  const selectMake = (path: string) => {
    setOpen(false);
    if (path !== pathname) void navigate(path);
  };

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        <button
          className={cn("fixed right-0 md:top-[200px] z-20 btn_hotline", tabTop, open && "invisible")}
          aria-haspopup="dialog"
          aria-label="Select vehicle make"
        >
          {/* Icon only on phones, so the fixed tab never covers the page. */}
          <span className="btn-3d btn-3d-primary flex items-center gap-2 rounded-l-lg py-3 pl-5 pr-3 font-semibold uppercase sm:px-5">
            <CarFront className="size-5" aria-hidden="true" />
            <span className="hidden sm:inline">Select Vehicle Make</span>
          </span>
        </button>
      </DialogTrigger>

      <DialogContent className="max-w-2xl gap-0 overflow-hidden p-0 sm:rounded-2xl">
        <DialogHeader className="relative overflow-hidden border-b bg-whiteTwo px-6 py-7 text-left dark:bg-blackTwo">
          <div
            className="absolute inset-0 bg-no-repeat opacity-20 dark:opacity-60"
            style={{ backgroundImage: `url(${IMAGES.patterns.tyrePrint})`, backgroundPosition: "right -220px center" }}
            aria-hidden="true"
          />
          <p className="relative font-sans text-xs font-semibold uppercase tracking-[0.2em] text-primary dark:text-neutral-400">
            {makes.length} makes · {totalProducts} turbos
          </p>
          <DialogTitle className="relative text-3xl font-extrabold">Select your vehicle make</DialogTitle>
          <DialogDescription className="relative text-sm">
            Pick a make to see the turbochargers and cartridges that fit it.
          </DialogDescription>
        </DialogHeader>

        <Command className="rounded-none bg-background">
          <div className="border-b px-2 [&_[cmdk-input-wrapper]]:border-0">
            <CommandInput placeholder="Search makes, e.g. BMW" className="h-12 text-base" />
          </div>
          <CommandList className="max-h-[min(60vh,26rem)] p-2">
            <CommandEmpty className="flex flex-col items-center gap-2 py-10 text-sm text-muted-foreground">
              <Search className="size-5" aria-hidden="true" />
              No make matches that search.
            </CommandEmpty>
            <CommandGroup className="[&_[cmdk-group-items]]:grid [&_[cmdk-group-items]]:gap-1.5 sm:[&_[cmdk-group-items]]:grid-cols-2">
              {makes.map((make) => {
                const isCurrent = pathname.startsWith(make.path);
                return (
                  <CommandItem
                    key={make.slug}
                    value={make.name}
                    onSelect={() => selectMake(make.path)}
                    className={cn(
                      "group cursor-pointer gap-3 rounded-xl border border-transparent px-3 py-2.5 data-[selected=true]:border-border",
                      isCurrent && "border-border bg-muted"
                    )}
                  >
                    <span className="grid size-10 shrink-0 place-items-center rounded-lg bg-muted font-display text-lg font-bold text-primary group-data-[selected=true]:bg-background">
                      {make.name.slice(0, 2)}
                    </span>
                    <span className="flex min-w-0 flex-1 flex-col">
                      <span className="truncate text-base font-semibold">{make.name}</span>
                      <span className="text-xs text-muted-foreground">
                        {make.productCount} {make.productCount === 1 ? "product" : "products"}
                      </span>
                    </span>
                    {isCurrent ? (
                      <Check className="size-4 text-primary" aria-label="Current make" />
                    ) : (
                      <ChevronRight className="size-4 text-muted-foreground transition-transform group-data-[selected=true]:translate-x-0.5 group-data-[selected=true]:text-foreground" aria-hidden="true" />
                    )}
                  </CommandItem>
                );
              })}
            </CommandGroup>
          </CommandList>
        </Command>
      </DialogContent>
    </Dialog>
  );
}
