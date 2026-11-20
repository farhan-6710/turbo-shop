"use client";

import { useCallback, useEffect, useState } from "react";
import useEmblaCarousel from "embla-carousel-react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { REVIEWS } from "@/data/reviews";
import { cn } from "@/lib/utils";
import ReviewCard from "./ReviewCard";

const pad = (value: number) => String(value).padStart(2, "0");

/** Customer reviews in a centred, looping carousel with prev / dots / next controls. */
const ReviewsSection = () => {
  const [emblaRef, emblaApi] = useEmblaCarousel({ loop: true, align: "center" });
  const [selected, setSelected] = useState(0);

  const scrollPrev = useCallback(() => emblaApi?.scrollPrev(), [emblaApi]);
  const scrollNext = useCallback(() => emblaApi?.scrollNext(), [emblaApi]);
  const scrollTo = useCallback((index: number) => emblaApi?.scrollTo(index), [emblaApi]);

  useEffect(() => {
    if (!emblaApi) return;
    const onSelect = () => setSelected(emblaApi.selectedScrollSnap());
    emblaApi.on("select", onSelect);
    return () => {
      emblaApi.off("select", onSelect);
    };
  }, [emblaApi]);

  return (
    <section className="relative overflow-hidden border-t bg-whiteTwo py-16 dark:bg-blackTwo sm:py-24">
      <div className="container relative mx-auto space-y-12 px-4">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <div className="max-w-2xl space-y-4">
            <p className="inline-flex items-center gap-2 font-sans text-sm font-semibold uppercase tracking-[0.2em] text-primary dark:text-neutral-400">
              <span className="h-px w-8 bg-primary dark:bg-neutral-600" aria-hidden="true" />
              Reviews
            </p>
            <h2 className="text-4xl font-extrabold leading-tight sm:text-5xl">
              Real <span className="text-glow">customer</span> stories
            </h2>
            <span className="block h-1 w-16 rounded-full bg-primary" aria-hidden="true" />
            <p className="text-muted-foreground">Drivers and workshops on rebuilds, cartridges and getting the right part first time.</p>
          </div>
          <p className="font-display text-7xl font-extrabold leading-none text-muted-foreground/20 sm:text-8xl" aria-label={`${REVIEWS.length} reviews`}>
            {pad(REVIEWS.length)}
          </p>
        </div>

        {/* Embla's viewport must clip sideways; the extra vertical padding (cancelled by the negative margin) leaves room for the active card's shadow. */}
        <div className="-my-10 overflow-hidden py-14" ref={emblaRef}>
          <ul className="flex">
            {REVIEWS.map((review, index) => (
              <li key={index} className="min-w-0 flex-none basis-[88%] px-3 sm:basis-1/2 lg:basis-1/3">
                <ReviewCard index={index} active={index === selected} {...review} />
              </li>
            ))}
          </ul>
        </div>

        <div className="flex items-center justify-center gap-4">
          <Button variant="outline" size="icon" onClick={scrollPrev} aria-label="Previous review" className="size-11 rounded-full">
            <ChevronLeft aria-hidden="true" />
          </Button>
          <div className="flex items-center gap-2">
            {REVIEWS.map((_, index) => (
              <button
                key={index}
                onClick={() => scrollTo(index)}
                aria-label={`Show review ${index + 1}`}
                aria-current={index === selected}
                className={cn("h-2 rounded-full transition-all", index === selected ? "w-8 bg-primary" : "w-2 bg-muted-foreground/30 hover:bg-muted-foreground/60")}
              />
            ))}
          </div>
          <Button variant="outline" size="icon" onClick={scrollNext} aria-label="Next review" className="size-11 rounded-full">
            <ChevronRight aria-hidden="true" />
          </Button>
        </div>
      </div>
    </section>
  );
};

export default ReviewsSection;
