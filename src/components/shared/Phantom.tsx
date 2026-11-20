"use client";

import { useContext, useEffect, useLayoutEffect, useRef, type ReactNode } from "react";
import { SkeletonContext } from "@/lib/skeletonContext";

const FALLBACK_RADIUS = 6;

interface PhantomProps {
  className?: string;
  children: ReactNode;
}

/** phantom-ui only draws child elements; text beside an icon would vanish, so mark such elements as one block. */
const markTextBlocks = (host: HTMLElement | null) => {
  for (const element of host?.querySelectorAll("*") ?? []) {
    const hasText = [...element.childNodes].some((node) => node.nodeType === Node.TEXT_NODE && node.textContent?.trim());
    if (hasText && element.children.length > 0) element.setAttribute("data-shimmer-no-children", "");
  }
};

/**
 * Loading state, ported from DayFlow: phantom-ui measures the real layout inside and shimmers over it.
 * Render the screen's own components with placeholder content inside, and only while loading.
 * A Phantom inside another adds nothing, so a whole screen can wrap parts that have their own.
 */
const Phantom = ({ className, children }: PhantomProps) => {
  const nested = useContext(SkeletonContext);
  const hostRef = useRef<HTMLElement>(null);

  // The web component touches `window`, so it loads in the browser only (never during SSR).
  useEffect(() => {
    void import("@aejkatappaja/phantom-ui");
  }, []);

  useLayoutEffect(() => markTextBlocks(hostRef.current));

  if (nested) return children;

  return (
    <SkeletonContext.Provider value={true}>
      <phantom-ui
        ref={hostRef}
        loading
        inert
        aria-busy="true"
        className={className}
        background-color="hsl(var(--muted))"
        shimmer-color="color-mix(in oklab, hsl(var(--card)) 70%, transparent)"
        fallback-radius={FALLBACK_RADIUS}
      >
        {children}
      </phantom-ui>
    </SkeletonContext.Provider>
  );
};

export default Phantom;
