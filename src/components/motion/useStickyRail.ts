"use client";

import { useCallback, useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { prefersReducedMotion } from "./useMotionSafe";

/**
 * Horizontal scroll driven by vertical scrolling, using `position: sticky`.
 *
 * Deliberately NOT ScrollTrigger's `pin: true`. Pinning works by wrapping the
 * pinned element in a `.pin-spacer` div at runtime, which moves DOM that React
 * owns. On a route change React then tries to remove the original <section>
 * from the parent it remembers, the node is no longer there, and the app throws
 *
 *     NotFoundError: Failed to execute 'removeChild' on 'Node'
 *
 * Sticky positioning achieves the same effect with no DOM mutation at all, so
 * React's tree stays exactly as React left it.
 *
 * How it works: the outer section is made tall enough to provide the scroll
 * distance, and an inner sticky wrapper holds the viewport while the track is
 * translated horizontally against the section's scroll progress.
 *
 * Only runs on a fine-pointer desktop. Touch devices keep native swiping, and
 * reduced motion disables it entirely.
 */
export function useStickyRail<S extends HTMLElement, T extends HTMLElement>(
  /** Called on every scroll update, with the track element. */
  onProgress?: (track: T) => void,
) {
  const section = useRef<S>(null);
  const track = useRef<T>(null);

  // Kept in a ref so changing the callback does not tear down the trigger.
  const progressRef = useRef(onProgress);
  useEffect(() => {
    progressRef.current = onProgress;
  }, [onProgress]);

  const measure = useCallback(() => {
    const el = track.current;
    if (!el) return 0;
    // How far the track must travel to bring its right edge into view.
    return Math.max(0, el.scrollWidth - window.innerWidth + 96);
  }, []);

  useEffect(() => {
    const canRun = window.matchMedia("(min-width: 1024px) and (pointer: fine)");
    if (prefersReducedMotion() || !canRun.matches) return;

    gsap.registerPlugin(ScrollTrigger);

    const sectionEl = section.current;
    const trackEl = track.current;
    if (!sectionEl || !trackEl) return;

    // The section is tall enough to scroll through the whole track.
    const setHeight = () => {
      sectionEl.style.height = `${window.innerHeight + measure()}px`;
    };
    setHeight();

    const ctx = gsap.context(() => {
      gsap.to(trackEl, {
        x: () => -measure(),
        ease: "none",
        scrollTrigger: {
          trigger: sectionEl,
          start: "top top",
          end: "bottom bottom",
          scrub: 0.6,
          invalidateOnRefresh: true,
          onRefresh: setHeight,
          onUpdate: () => progressRef.current?.(trackEl),
        },
      });
    }, sectionEl);

    /*
     * Guards against a stale trigger position.
     *
     * `setHeight()` above measures `trackEl.scrollWidth` at mount, but a web
     * font swap, a late-loading image, or anything else that nudges the
     * track's width after that point leaves the trigger's start/end computed
     * against an outdated section height. When that happens the pin can
     * engage a frame early or late relative to the section actually
     * scrolling into place, which — combined with the sticky wrapper's own
     * stacking — can show this section's content over the one above it for a
     * moment. A refresh re-measures everything from the current DOM, so this
     * keeps the trigger honest regardless of what changed the width.
     */
    let refreshQueued = false;
    const queueRefresh = () => {
      if (refreshQueued) return;
      refreshQueued = true;
      requestAnimationFrame(() => {
        refreshQueued = false;
        ScrollTrigger.refresh();
      });
    };

    const resizeObserver = new ResizeObserver(queueRefresh);
    resizeObserver.observe(trackEl);

    document.fonts?.ready?.then(queueRefresh).catch(() => {});

    return () => {
      resizeObserver.disconnect();
      ctx.revert();
      // The inline height is ours, so clear it on the way out.
      sectionEl.style.height = "";
    };
  }, [measure]);

  return { section, track };
}
