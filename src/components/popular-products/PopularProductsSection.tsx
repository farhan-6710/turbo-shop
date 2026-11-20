"use client";

import { useCallback, useEffect, useState } from "react";
import useEmblaCarousel from "embla-carousel-react";
import { ArrowRight, ChevronLeft, ChevronRight, PackageSearch } from "lucide-react";
import { Button } from "@/components/ui/button";
import ProductCard from "@/components/product/ProductCard";
import EmptyState from "@/components/shared/EmptyState";
import { Product } from "@/lib/productTypes";
import { TransitionLink } from "@/lib/TransitionLink";

const AUTOPLAY_MS = 4000;
const REDUCED_MOTION = "(prefers-reduced-motion: reduce)";

const pad = (value: number) => String(value).padStart(2, "0");

/** Home carousel of universal parts, using the shared product card. */
const PopularProductsSection = ({ products }: { products: Product[] }) => {
  const [emblaRef, emblaApi] = useEmblaCarousel({ loop: true, align: "start" });
  const [selected, setSelected] = useState(0);
  const [snapCount, setSnapCount] = useState(0);
  const [paused, setPaused] = useState(false);

  const scrollPrev = useCallback(() => emblaApi?.scrollPrev(), [emblaApi]);
  const scrollNext = useCallback(() => emblaApi?.scrollNext(), [emblaApi]);

  useEffect(() => {
    if (!emblaApi) return;
    const sync = () => {
      setSelected(emblaApi.selectedScrollSnap());
      setSnapCount(emblaApi.scrollSnapList().length);
    };
    sync();
    emblaApi.on("select", sync).on("reInit", sync);
    return () => {
      emblaApi.off("select", sync).off("reInit", sync);
    };
  }, [emblaApi]);

  useEffect(() => {
    if (!emblaApi || paused || window.matchMedia(REDUCED_MOTION).matches) return;
    const timer = setInterval(() => emblaApi.scrollNext(), AUTOPLAY_MS);
    return () => clearInterval(timer);
  }, [emblaApi, paused]);

  if (products.length === 0) {
    return (
      <section className="border-t bg-whiteTwo py-16 dark:bg-blackTwo sm:py-20">
        <div className="container mx-auto px-4">
          <EmptyState
            icon={PackageSearch}
            title="Popular parts are on their way"
            description="We're restocking this list. Browse universal parts or ask us for a quote in the meantime."
            action={
              <Button asChild className="font-sans">
                <TransitionLink href="/universal-products">Browse universal parts</TransitionLink>
              </Button>
            }
          />
        </div>
      </section>
    );
  }

  const progress = snapCount > 0 ? ((selected + 1) / snapCount) * 100 : 0;

  return (
    <section className="relative overflow-hidden border-t bg-whiteTwo py-16 dark:bg-blackTwo sm:py-20">

      <div className="container relative mx-auto space-y-10 px-4">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <div className="max-w-2xl space-y-3">
            <p className="inline-flex items-center gap-2 font-sans text-sm font-semibold uppercase tracking-[0.2em] text-primary dark:text-neutral-400">
              <span className="h-px w-8 bg-primary dark:bg-neutral-600" aria-hidden="true" />
              Universal parts
            </p>
            <h2 className="text-4xl font-extrabold leading-tight sm:text-5xl">
              Popular <span className="text-glow">turbo parts</span>
            </h2>
            <p className="text-muted-foreground">Wheels, housings, bearings and kits that fit across makes, ready to order.</p>
          </div>

          <div className="flex items-center gap-4">
            <span className="font-display text-2xl font-bold tabular-nums">
              {pad(selected + 1)}
              <span className="text-muted-foreground"> / {pad(snapCount)}</span>
            </span>
            <div className="flex gap-2">
              <Button variant="outline" size="icon" onClick={scrollPrev} aria-label="Previous products" className="size-11 rounded-full">
                <ChevronLeft aria-hidden="true" />
              </Button>
              <Button size="icon" onClick={scrollNext} aria-label="Next products" className="size-11 rounded-full">
                <ChevronRight aria-hidden="true" />
              </Button>
            </div>
          </div>
        </div>

        <div
          className="-mx-3 -my-8 overflow-hidden px-0 py-10"
          ref={emblaRef}
          onMouseEnter={() => setPaused(true)}
          onMouseLeave={() => setPaused(false)}
          onFocusCapture={() => setPaused(true)}
          onBlurCapture={() => setPaused(false)}
        >
          <ul className="flex">
            {products.map((product) => (
              <li key={product.id} className="flex min-w-0 flex-none basis-full px-3 sm:basis-1/2 lg:basis-1/3 xl:basis-1/4">
                <div className="w-full [&>article]:h-full">
                  <ProductCard product={product} />
                </div>
              </li>
            ))}
          </ul>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-4">
          <div className="h-1 min-w-[12rem] flex-1 overflow-hidden rounded-full bg-border" aria-hidden="true">
            <div className="h-full rounded-full bg-primary transition-[width] duration-500" style={{ width: `${progress}%` }} />
          </div>
          <TransitionLink href="/universal-products" className="inline-flex items-center gap-2 font-sans font-semibold">
            Browse all universal products
            <ArrowRight className="size-4 text-primary" aria-hidden="true" />
          </TransitionLink>
        </div>
      </div>
    </section>
  );
};

export default PopularProductsSection;
