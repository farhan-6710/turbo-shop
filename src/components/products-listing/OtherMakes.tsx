"use client";

import { ArrowRight } from "lucide-react";
import { useMakes } from "@/components/providers/CatalogProvider";
import { TransitionLink } from "@/lib/TransitionLink";

interface OtherMakesProps {
  currentSlug: string;
}

/** Tiles linking to every other make's catalogue. */
const OtherMakes = ({ currentSlug }: OtherMakesProps) => {
  const makes = useMakes().filter((make) => make.slug !== currentSlug);
  if (makes.length === 0) return null;

  return (
    <section className="bg-whiteTwo py-16 dark:bg-blackTwo sm:py-20">
      <div className="container mx-auto space-y-8 px-4">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div className="space-y-2">
            <p className="font-sans text-sm font-semibold uppercase tracking-[0.2em] text-primary dark:text-neutral-400">More makes</p>
            <h2 className="text-4xl font-extrabold">Shop another make</h2>
          </div>
          <p className="max-w-sm text-muted-foreground">Turbos and cartridges for {makes.length} more makes, each with its own catalogue.</p>
        </div>

        <ul className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-6">
          {makes.map((make) => (
            <li key={make.slug}>
              <TransitionLink
                href={make.path}
                className="group relative flex h-full flex-col justify-between gap-6 overflow-hidden rounded-2xl border bg-card p-4 text-foreground hover:-translate-y-0.5 hover:shadow-lg hover:text-foreground dark:hover:text-foreground"
              >
                <span className="pointer-events-none absolute -right-2 -top-4 font-display text-7xl font-extrabold text-muted transition" aria-hidden="true">
                  {make.name.slice(0, 2)}
                </span>
                <span className="relative font-sans text-xs uppercase tracking-wider text-muted-foreground">
                  {make.productCount} {make.productCount === 1 ? "product" : "products"}
                </span>
                <span className="relative flex items-center justify-between gap-2">
                  <span className="font-display text-xl font-bold">{make.name}</span>
                  <ArrowRight className="size-4 text-primary transition group-hover:translate-x-1" aria-hidden="true" />
                </span>
              </TransitionLink>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
};

export default OtherMakes;
