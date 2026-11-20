"use client";

import { type PointerEvent, useEffect, useRef } from "react";
import { motion, useInView, useMotionValue, useReducedMotion, useSpring, useTransform } from "framer-motion";
import { MousePointer2 } from "lucide-react";
import { brand } from "@/constants/brand";
import { IMAGES } from "@/constants/images";
import { cn } from "@/lib/utils";
import FooterGauge from "./FooterGauge";
import { MAX_PSI, RESTING_BOOST } from "./gaugeGeometry";

/** Needle physics: a little overshoot, like a real gauge settling. */
const NEEDLE_SPRING = { stiffness: 55, damping: 11, mass: 0.9 };
const IN_VIEW_AMOUNT = 0.35;

const SERVICES = brand.badgeRing
  .split("•")
  .map((word) => word.trim())
  .filter((word) => word && word !== brand.name);

/**
 * The shop name as a wordmark: the highlight word glows orange, the rest is outlined. Letters lift on hover.
 * Words sit either side of the centre so the gap lands on the gauge's needle hub.
 */
const Wordmark = () => {
  const [first, ...rest] = brand.name.split(" ");
  const words = [first, rest.join(" ")];

  return (
    <p className="grid select-none grid-cols-[1fr_0.9em_1fr] font-display text-[10vw] font-black uppercase leading-[0.78] tracking-tight lg:text-[7.25rem]">
      {words.map((word, wordIndex) => {
        const isHighlight = word.toLowerCase() === brand.taglineHighlight.toLowerCase();
        return (
          <span
            key={word}
            className={cn(
              "pointer-events-auto whitespace-nowrap",
              wordIndex === 0 ? "col-start-1 text-right" : "col-start-3 text-left",
              isHighlight ? "text-glow" : "text-outline"
            )}
          >
            {word.split("").map((letter, index) => (
              <span key={index} className="inline-block transition duration-300 ease-out hover:-translate-y-[0.08em] hover:text-primary">
                {letter}
              </span>
            ))}
          </span>
        );
      })}
    </p>
  );
};

/**
 * Footer finale: the shop name under a boost gauge. The needle sweeps up when the footer scrolls into view,
 * follows the cursor across the gauge, and springs back when it leaves. Reduced motion shows it at rest.
 */
const FooterShowpiece = () => {
  const stage = useRef<HTMLDivElement>(null);
  const isInView = useInView(stage, { once: true, amount: IN_VIEW_AMOUNT });
  const prefersReducedMotion = useReducedMotion();
  const boost = useMotionValue(prefersReducedMotion ? RESTING_BOOST : 0);
  const needle = useSpring(boost, NEEDLE_SPRING);
  const shown = prefersReducedMotion ? boost : needle;
  const psi = useTransform(shown, (value) => (Math.min(Math.max(value, 0), 1) * MAX_PSI).toFixed(1));

  useEffect(() => {
    if (isInView) boost.set(RESTING_BOOST);
  }, [isInView, boost]);

  const rev = (event: PointerEvent<HTMLDivElement>) => {
    if (prefersReducedMotion || event.pointerType !== "mouse") return;
    const box = event.currentTarget.getBoundingClientRect();
    boost.set(Math.min(Math.max((event.clientX - box.left) / box.width, 0), 1));
  };

  return (
    <div className="relative overflow-hidden border-t">
      <div
        className="pointer-events-none absolute inset-0 bg-no-repeat opacity-30 dark:opacity-100"
        style={{ backgroundImage: `url(${IMAGES.patterns.tyrePrint})`, backgroundPosition: "left -260px bottom -60px" }}
        aria-hidden="true"
      />

      <div className="container relative mx-auto px-4 pt-14 sm:pt-16">
        <div className="flex flex-col items-center gap-3 text-center">
          <p className="inline-flex items-center gap-3 font-sans text-sm font-semibold uppercase tracking-[0.25em] text-primary dark:text-neutral-400">
            <span className="h-px w-8 bg-primary dark:bg-neutral-600" aria-hidden="true" />
            Built for boost
            <span className="h-px w-8 bg-primary dark:bg-neutral-600" aria-hidden="true" />
          </p>
          <p className="hidden items-center gap-2 font-sans text-xs text-muted-foreground [@media(hover:hover)]:inline-flex">
            <MousePointer2 className="size-3.5" aria-hidden="true" />
            Move across the gauge to rev it
          </p>
        </div>

        <div ref={stage} onPointerMove={rev} onPointerLeave={() => boost.set(RESTING_BOOST)} className="relative mx-auto mt-6 aspect-[1000/520] w-full max-w-6xl">
          <FooterGauge boost={shown} />

          <div className="pointer-events-none absolute inset-x-0 top-[38%] flex flex-col items-center" aria-hidden="true">
            <span className="font-sans text-[10px] font-semibold uppercase tracking-[0.3em] text-muted-foreground sm:text-xs">Boost</span>
            <span className="font-display text-4xl font-black tabular-nums leading-none sm:text-6xl lg:text-7xl">
              <motion.span>{psi}</motion.span>
              <span className="ml-1 font-sans text-sm font-bold text-primary sm:text-lg">PSI</span>
            </span>
          </div>

          <div className="pointer-events-none absolute inset-x-0 bottom-0 text-center">
            <Wordmark />
          </div>
        </div>

        <ul className="flex flex-wrap items-center justify-center gap-x-4 gap-y-2 py-8 font-sans text-sm font-semibold uppercase tracking-[0.2em] text-muted-foreground sm:py-10">
          {SERVICES.map((service, index) => (
            <li key={service} className="inline-flex items-center gap-4">
              {index > 0 && <span className="size-1.5 rounded-full bg-primary" aria-hidden="true" />}
              {service}
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
};

export default FooterShowpiece;
