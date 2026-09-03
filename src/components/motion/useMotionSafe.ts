"use client";

import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

/** The site's master curve, matching --ease-expo-out in globals.css. */
export const EASE_EXPO_OUT = [0.16, 1, 0.3, 1] as const;

/** True when the visitor has asked for reduced motion. */
export function prefersReducedMotion() {
  if (typeof window === "undefined") return false;
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

/**
 * Runs GSAP work inside a context scoped to `ref`, and reverts it on unmount.
 *
 * The callback receives the root element. It is skipped entirely under reduced
 * motion, and `onReducedMotion` runs instead so the component can put itself
 * into its final visible state without any animation.
 *
 * Every animated element must be given `data-reveal`, which CSS forces visible
 * under reduced motion and which the failsafe below can rescue.
 */
export function useGsapContext(
  setup: (root: HTMLElement) => void,
  deps: unknown[] = [],
  onReducedMotion?: (root: HTMLElement) => void,
) {
  const ref = useRef<HTMLElement | null>(null);

  useEffect(() => {
    const root = ref.current;
    if (!root) return;

    if (prefersReducedMotion()) {
      onReducedMotion?.(root);
      // Nothing staged for animation may be left hidden.
      root.querySelectorAll<HTMLElement>("[data-reveal]").forEach((el) => {
        el.style.opacity = "1";
        el.style.transform = "none";
        el.style.clipPath = "none";
      });
      return;
    }

    gsap.registerPlugin(ScrollTrigger);
    const ctx = gsap.context(() => setup(root), root);
    return () => ctx.revert();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, deps);

  return ref;
}

/**
 * Shared ScrollTrigger settings for a one-shot reveal.
 *
 * Fires when the element reaches roughly 80% of the viewport and never replays, * as specified: toggleActions "play none none none".
 */
export const revealTrigger = (trigger: Element) => ({
  trigger,
  start: "top 80%",
  toggleActions: "play none none none" as const,
  once: true,
});
