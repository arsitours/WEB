"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";
import Lenis from "lenis";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

/**
 * Smooth momentum scrolling, driven by Lenis and synchronised with GSAP
 * ScrollTrigger so pinned sections and scrubbed timelines stay in step with the
 * eased scroll position rather than the native one.
 *
 * Disabled outright when the visitor prefers reduced motion, the page then
 * scrolls natively, which is the correct behaviour and also the accessible one.
 */
export function SmoothScroll() {
  const pathname = usePathname();

  useEffect(() => {
    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (prefersReduced.matches) return;

    gsap.registerPlugin(ScrollTrigger);

    const lenis = new Lenis({
      // Weighted and premium, never bouncy. Lower lerp = heavier glide.
      lerp: 0.09,
      smoothWheel: true, // Touch devices already scroll well; overriding them hurts more than helps.
      syncTouch: false,
    });

    lenis.on("scroll", ScrollTrigger.update);

    const tick = (time: number) => lenis.raf(time * 1000);
    gsap.ticker.add(tick);
    gsap.ticker.lagSmoothing(0);

    // Lenis owns the scroll position, so window.scrollTo() does nothing while it
    // is running. Exposing the instance in development makes the page scriptable
    // from the console (lenis.scrollTo(y)) for debugging and screenshots.
    if (process.env.NODE_ENV === "development") {
      (window as unknown as { lenis?: Lenis }).lenis = lenis;
    }

    // In-page anchors have to go through Lenis to be eased rather than jumped.
    const onAnchorClick = (e: MouseEvent) => {
      const anchor = (e.target as HTMLElement)?.closest?.('a[href^="#"]');
      if (!anchor) return;
      const id = anchor.getAttribute("href");
      if (!id || id === "#") return;
      const target = document.querySelector(id);
      if (!target) return;
      e.preventDefault();
      lenis.scrollTo(target as HTMLElement, { offset: -96 });
    };
    document.addEventListener("click", onAnchorClick);

    return () => {
      document.removeEventListener("click", onAnchorClick);
      gsap.ticker.remove(tick);
      gsap.ticker.lagSmoothing(500, 33);
      lenis.destroy();
    };
  }, []);

  // A new route means a new set of triggers with new positions.
  useEffect(() => {
    ScrollTrigger.refresh();
  }, [pathname]);

  return null;
}
