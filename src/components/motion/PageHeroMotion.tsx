"use client";

import { useEffect, useRef, type ReactNode } from "react";
import { gsap } from "gsap";
import { prefersReducedMotion } from "./useMotionSafe";

/**
 * The load sequence for interior page heroes.
 *
 * A shorter version of the homepage sequence, the gold rule draws, then the
 * breadcrumb, heading and intro rise together on a small stagger. Runs once on
 * mount; there is no scroll trigger because the hero is above the fold.
 *
 * Elements are staged by JavaScript rather than CSS, so if the bundle never
 * runs the hero simply renders in its final state.
 */
export function PageHeroMotion({
  children,
  className,
}: {
  children: ReactNode;
  className?: string;
}) {
  const root = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = root.current;
    if (!el || prefersReducedMotion()) return;

    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ defaults: { ease: "power3.out" } });

      tl.fromTo(
        "[data-hero-rule]",
        { scaleX: 0 },
        { scaleX: 1, duration: 0.8 },
        0,
      ).fromTo(
        "[data-hero-item]",
        { opacity: 0, y: 24 },
        { opacity: 1, y: 0, duration: 0.85, stagger: 0.1 },
        0.12,
      );
    }, el);

    return () => ctx.revert();
  }, []);

  return (
    <div ref={root} className={className}>
      {children}
    </div>
  );
}
