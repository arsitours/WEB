"use client";

import Image from "next/image";
import Link from "next/link";
import { useCallback, useState } from "react";
import { useStickyRail } from "@/components/motion/useStickyRail";
import type { Tour } from "@/data/types";
import { cn } from "@/lib/utils";

/**
 * A horizontal gallery of destinations with a running counter.
 *
 * On a fine-pointer desktop the section holds still while the track travels
 * sideways; the item nearest the centre scales up and the others dim. On touch
 * devices it is a swipeable rail with scroll snapping, and the counter follows
 * the scroll position.
 *
 * The hold uses `position: sticky`, not ScrollTrigger's `pin`. Pinning rewraps
 * the section in a spacer element at runtime, which breaks React's ownership of
 * the DOM and throws a removeChild error on route change. See useStickyRail.
 */
export function PinnedGallery({ tours }: { tours: Tour[] }) {
  const [active, setActive] = useState(0);
  const total = tours.length;

  /**
   * Marks the item closest to the middle of the viewport as active.
   * The track is passed in rather than read from a ref, so this callback does
   * not depend on a binding declared further down.
   */
  const updateActive = useCallback((trackEl: HTMLUListElement) => {
    const items = trackEl.children;
    if (!items.length) return;
    const centre = window.innerWidth / 2;
    let best = 0;
    let bestDistance = Infinity;
    for (let i = 0; i < items.length; i++) {
      const rect = (items[i] as HTMLElement).getBoundingClientRect();
      const distance = Math.abs(rect.left + rect.width / 2 - centre);
      if (distance < bestDistance) {
        bestDistance = distance;
        best = i;
      }
    }
    // Only re-render when the active item actually changes.
    setActive((prev) => (prev === best ? prev : best));
  }, []);

  const { section, track } = useStickyRail<HTMLElement, HTMLUListElement>(
    updateActive,
  );

  return (
    <section
      ref={section}
      aria-labelledby="gallery-rail"
      className="relative bg-navy-900"
    >
      <div className="overflow-hidden py-16 lg:sticky lg:top-0 lg:flex lg:h-svh lg:flex-col lg:justify-center lg:py-0">
        <div className="container-page">
          <div className="flex flex-wrap items-end justify-between gap-6">
            <div>
              <span
                aria-hidden="true"
                className="mb-6 block h-0.5 w-12 bg-gold-400"
              />
              <h2 id="gallery-rail" className="text-3xl text-white sm:text-4xl">
                Where we travel
              </h2>
            </div>

            {/* Counter */}
            <p className="font-display text-2xl text-white/45" aria-live="polite">
              <span className="text-gold-300">
                {String(active + 1).padStart(2, "0")}
              </span>
              <span className="mx-2 text-white/25">/</span>
              <span>{String(total).padStart(2, "0")}</span>
            </p>
          </div>
        </div>

        <div className="mt-9 lg:mt-12">
          <ul
            ref={track}
            onScroll={(e) => updateActive(e.currentTarget)}
            className="rail-snap flex gap-5 overflow-x-auto px-5 pb-4 md:px-8 lg:overflow-visible lg:px-10 lg:pb-0"
          >
            {tours.map((tour, i) => (
              <li
                key={tour.slug}
                className="w-[78vw] max-w-sm shrink-0 snap-center sm:w-[44vw] lg:w-[24rem]"
              >
                <Link
                  href={`/tours/${tour.slug}`}
                  className={cn(
                    "group block transition-[transform,opacity] duration-500 ease-[var(--ease-expo-out)]",
                    // The item nearest the centre is emphasised; the rest recede.
                    i === active
                      ? "scale-100 opacity-100"
                      : "opacity-55 lg:scale-[0.94]",
                  )}
                >
                  <div className="relative aspect-[4/5] overflow-hidden rounded-lg bg-navy-800">
                    <Image
                      src={tour.heroImage.src}
                      alt={tour.heroImage.alt}
                      fill
                      sizes="(min-width: 1024px) 24rem, (min-width: 640px) 44vw, 78vw"
                      className="object-cover transition-transform duration-[700ms] ease-[var(--ease-expo-out)] group-hover:scale-[1.05]"
                    />
                    <div className="scrim-navy-soft absolute inset-0" />
                    <div className="absolute inset-x-0 bottom-0 p-5">
                      <p className="text-sm text-gold-200">{tour.dateLabel}</p>
                      <h3 className="mt-1 text-xl text-white">
                        {tour.shortName ?? tour.name}
                      </h3>
                    </div>
                  </div>
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <p className="container-page mt-6 text-sm text-white/50 lg:hidden">
          Swipe to explore.
        </p>
      </div>
    </section>
  );
}
