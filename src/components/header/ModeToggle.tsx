"use client";

import { useEffect, useRef, useState } from "react";
import { flushSync } from "react-dom";
import { Moon, Sun } from "lucide-react";
import { useTheme } from "next-themes";
import { Button } from "@/components/ui/button";

const REDUCED_MOTION = "(prefers-reduced-motion: reduce)";

const isInside = (rect: DOMRect, x: number, y: number): boolean =>
  x >= rect.left && x <= rect.right && y >= rect.top && y <= rect.bottom;

/** Light/dark switch. The new theme grows as a circle from the button (see `theme-reveal` in globals.css). */
export function ModeToggle() {
  const { resolvedTheme, setTheme } = useTheme();
  const [mounted, setMounted] = useState(false);
  const [animating, setAnimating] = useState(false);
  const buttonRef = useRef<HTMLButtonElement>(null);
  const transitionRef = useRef<ViewTransition | null>(null);

  useEffect(() => setMounted(true), []);

  // Applies the class now as well as through next-themes, so the view transition captures the new theme.
  const applyTheme = (dark: boolean) => {
    document.documentElement.classList.toggle("dark", dark);
    document.documentElement.classList.toggle("light", !dark);
    setTheme(dark ? "dark" : "light");
  };

  const switchTheme = (dark: boolean) => {
    const button = buttonRef.current;
    if (!button || !document.startViewTransition || window.matchMedia(REDUCED_MOTION).matches) {
      applyTheme(dark);
      return;
    }
    const { left, top, width, height } = button.getBoundingClientRect();
    const root = document.documentElement;
    root.style.setProperty("--theme-x", `${left + width / 2}px`);
    root.style.setProperty("--theme-y", `${top + height / 2}px`);
    // A click mid-animation finishes the running switch at once and starts the next one.
    transitionRef.current?.skipTransition();
    const transition = document.startViewTransition(() => flushSync(() => applyTheme(dark)));
    transitionRef.current = transition;
    setAnimating(true);
    void transition.finished.finally(() => {
      if (transitionRef.current !== transition) return;
      transitionRef.current = null;
      setAnimating(false);
    });
  };

  // During a view transition the browser sends clicks to <html>; catch the ones on the toggle's spot.
  useEffect(() => {
    if (!animating) return;
    const onPointerDown = (event: PointerEvent) => {
      const button = buttonRef.current;
      if (!button || !isInside(button.getBoundingClientRect(), event.clientX, event.clientY)) return;
      event.preventDefault();
      switchTheme(!document.documentElement.classList.contains("dark"));
    };
    document.addEventListener("pointerdown", onPointerDown, true);
    return () => document.removeEventListener("pointerdown", onPointerDown, true);
  });

  if (!mounted) return null;

  const isDark = resolvedTheme === "dark";
  const Icon = isDark ? Sun : Moon;

  return (
    <Button
      ref={buttonRef}
      variant="outline"
      size="icon"
      className="border-gray-300 dark:border-stone-700"
      aria-label={isDark ? "Switch to light theme" : "Switch to dark theme"}
      onClick={() => switchTheme(!isDark)}
    >
      <Icon className="h-[1.2rem] w-[1.2rem]" aria-hidden="true" />
    </Button>
  );
}
