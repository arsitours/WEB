"use client";

import { useEffect, useRef, type ReactNode } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { prefersReducedMotion, revealTrigger } from "./useMotionSafe";
import { cn } from "@/lib/utils";

/**
 * Scroll reveals, the default entrance for every section on the site.
 *
 * Elements enter as they reach ~80% of the viewport: opacity 0→1 and y 40→0, * on power3.out, once only. Children stagger 0.08 to 0.12s.
 *
 * ── A hard rule ──────────────────────────────────────────────────────────
 * An animation must never be able to leave content permanently invisible.
 * Three things enforce that:
 *   1. The hidden state is applied by JavaScript, not by CSS. If the bundle
 *      never runs, everything renders visible.
 *   2. Reduced motion skips straight to the visible state.
 *   3. A failsafe timer reveals anything still hidden after 3 seconds, in case
 *      a trigger never fires.
 * ─────────────────────────────────────────────────────────────────────────
 */

const FAILSAFE_MS = 3000;

type Tag = "div" | "section" | "article" | "li" | "ul" | "span";

/** Animates the element itself as one unit. */
export function Reveal({
  children,
  className,
  as: Component = "div",
  y = 40,
  delay = 0,
  duration = 0.9,
}: {
  children: ReactNode;
  className?: string;
  as?: Tag;
  y?: number;
  /** Seconds. */
  delay?: number;
  duration?: number;
}) {
  const ref = useRef<HTMLElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el || prefersReducedMotion()) return;

    gsap.registerPlugin(ScrollTrigger);
    let failsafe: number | undefined;

    const ctx = gsap.context(() => {
      gsap.set(el, { opacity: 0, y });
      const tween = gsap.to(el, {
        opacity: 1,
        y: 0,
        duration,
        delay,
        ease: "power3.out",
        scrollTrigger: revealTrigger(el),
      });

      failsafe = window.setTimeout(() => {
        if (!tween.progress()) gsap.set(el, { opacity: 1, y: 0 });
      }, FAILSAFE_MS);
    }, el);

    return () => {
      if (failsafe) window.clearTimeout(failsafe);
      ctx.revert();
    };
  }, [y, delay, duration]);

  return (
    // @ts-expect-error, one ref type across the small set of allowed tags.
    <Component ref={ref} data-reveal className={className}>
      {children}
    </Component>
  );
}

/**
 * Staggers direct children into view.
 *
 * Children are selected with `[data-stagger-item]` so the wrapper can hold any
 * markup; if none are marked, every element child is used.
 */
export function StaggerGroup({
  children,
  className,
  as: Component = "div",
  y = 40,
  stagger = 0.1,
  delay = 0,
}: {
  children: ReactNode;
  className?: string;
  as?: Tag;
  y?: number;
  stagger?: number;
  delay?: number;
}) {
  const ref = useRef<HTMLElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el || prefersReducedMotion()) return;

    gsap.registerPlugin(ScrollTrigger);
    let failsafe: number | undefined;

    const ctx = gsap.context(() => {
      const marked = el.querySelectorAll<HTMLElement>("[data-stagger-item]");
      const items = marked.length
        ? Array.from(marked)
        : (Array.from(el.children) as HTMLElement[]);
      if (!items.length) return;

      gsap.set(items, { opacity: 0, y });
      const tween = gsap.to(items, {
        opacity: 1,
        y: 0,
        duration: 0.9,
        delay,
        stagger,
        ease: "power3.out",
        scrollTrigger: revealTrigger(el),
      });

      failsafe = window.setTimeout(() => {
        if (!tween.progress()) gsap.set(items, { opacity: 1, y: 0 });
      }, FAILSAFE_MS);
    }, el);

    return () => {
      if (failsafe) window.clearTimeout(failsafe);
      ctx.revert();
    };
  }, [y, stagger, delay]);

  return (
    // @ts-expect-error, one ref type across the small set of allowed tags.
    <Component ref={ref} data-reveal className={className}>
      {children}
    </Component>
  );
}

/** Marks a child of StaggerGroup when the wrapper has extra markup around it. */
export function StaggerItem({
  children,
  className,
  as: Component = "div",
}: {
  children: ReactNode;
  className?: string;
  as?: Tag;
}) {
  return (
    <Component data-stagger-item className={className}>
      {children}
    </Component>
  );
}

/**
 * Reveals an image with a clip-path wipe and a slow scale-down, as specified:
 * inset 100% → 0 combined with scale 1.1 → 1.
 *
 * Wrap a positioned image; the wrapper is what gets clipped.
 */
export function ClipReveal({
  children,
  className,
  direction = "up",
}: {
  children: ReactNode;
  className?: string;
  /** Which edge the wipe travels from. */
  direction?: "up" | "left";
}) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el || prefersReducedMotion()) return;

    gsap.registerPlugin(ScrollTrigger);
    let failsafe: number | undefined;

    const from = direction === "up" ? "inset(100% 0% 0% 0%)" : "inset(0% 100% 0% 0%)";

    const ctx = gsap.context(() => {
      const inner = el.firstElementChild as HTMLElement | null;
      gsap.set(el, { clipPath: from });
      if (inner) gsap.set(inner, { scale: 1.1 });

      const tl = gsap.timeline({ scrollTrigger: revealTrigger(el) });
      tl.to(el, {
        clipPath: "inset(0% 0% 0% 0%)",
        duration: 1.1,
        ease: "power3.out",
      });
      if (inner) {
        tl.to(inner, { scale: 1, duration: 1.4, ease: "power3.out" }, 0);
      }

      failsafe = window.setTimeout(() => {
        if (!tl.progress()) {
          gsap.set(el, { clipPath: "inset(0% 0% 0% 0%)" });
          if (inner) gsap.set(inner, { scale: 1 });
        }
      }, FAILSAFE_MS);
    }, el);

    return () => {
      if (failsafe) window.clearTimeout(failsafe);
      ctx.revert();
    };
  }, [direction]);

  return (
    <div ref={ref} data-reveal className={cn("overflow-hidden", className)}>
      {children}
    </div>
  );
}

/**
 * Slow parallax drift, roughly -8% to +8% of the element's height across the
 * time it is on screen. Never applied to text.
 */
export function Parallax({
  children,
  className,
  amount = 8,
}: {
  children: ReactNode;
  className?: string;
  /** Percentage of height to drift each way. */
  amount?: number;
}) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el || prefersReducedMotion()) return;

    gsap.registerPlugin(ScrollTrigger);

    const ctx = gsap.context(() => {
      gsap.fromTo(
        el,
        { yPercent: -amount },
        {
          yPercent: amount,
          ease: "none",
          scrollTrigger: {
            trigger: el,
            start: "top bottom",
            end: "bottom top",
            scrub: true,
            invalidateOnRefresh: true,
          },
        },
      );
    }, el);

    return () => ctx.revert();
  }, [amount]);

  return (
    <div ref={ref} className={className}>
      {children}
    </div>
  );
}

/** Counts a number up from zero when it scrolls into view. */
export function Counter({
  to,
  suffix = "",
  prefix = "",
  className,
  duration = 1.6,
}: {
  to: number;
  suffix?: string;
  prefix?: string;
  className?: string;
  duration?: number;
}) {
  const ref = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const final = `${prefix}${to}${suffix}`;

    if (prefersReducedMotion()) {
      el.textContent = final;
      return;
    }

    gsap.registerPlugin(ScrollTrigger);

    const ctx = gsap.context(() => {
      const value = { n: 0 };
      gsap.to(value, {
        n: to,
        duration,
        ease: "power2.out",
        scrollTrigger: revealTrigger(el),
        onUpdate: () => {
          el.textContent = `${prefix}${Math.round(value.n)}${suffix}`;
        },
        onComplete: () => {
          el.textContent = final;
        },
      });
    }, el);

    // If the trigger never fires, still show the real number.
    const failsafe = window.setTimeout(() => {
      if (el.textContent === "" || el.textContent === `${prefix}0${suffix}`) {
        el.textContent = final;
      }
    }, FAILSAFE_MS);

    return () => {
      window.clearTimeout(failsafe);
      ctx.revert();
    };
  }, [to, suffix, prefix, duration]);

  // Rendered with the final value so it is correct before hydration and in
  // any environment where the animation does not run.
  return (
    <span ref={ref} className={className}>
      {prefix}
      {to}
      {suffix}
    </span>
  );
}
