"use client";

import { TourCard } from "@/components/ui/TourCard";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Button } from "@/components/ui/Button";
import { useStickyRail } from "@/components/motion/useStickyRail";
import type { Tour } from "@/data/types";

/**
 * The season's departures as a horizontal rail.
 *
 * On desktop the section holds still while the track moves sideways with the
 * scroll. On touch devices it is a plain swipeable list with scroll snapping,
 * because taking over scrolling on a phone fights the user's own gesture.
 *
 * The hold is done with `position: sticky` rather than ScrollTrigger's `pin`,
 * so no DOM is moved and React's tree is left intact. See useStickyRail.
 */
export function TourRail({ tours }: { tours: Tour[] }) {
  const { section, track } = useStickyRail<HTMLElement, HTMLUListElement>();

  return (
    <section ref={section} className="relative bg-cream-50">
      <div className="relative overflow-hidden bg-cream-50 py-16 lg:sticky lg:top-0 lg:flex lg:h-svh lg:flex-col lg:justify-center lg:py-0">
        <div className="container-page">
          <div className="flex flex-wrap items-end justify-between gap-6">
            <SectionHeading
              id="tours-2026"
              title="The 2026 season"
              intro="Thirteen destinations across five regions. Group departures run on fixed dates with ten to twenty travellers; private tours can be arranged any time of year."
              className="max-w-2xl"
            />
            <Button href="/tours" variant="outline" className="shrink-0">
              View all tours
            </Button>
          </div>
        </div>

        {/* Rail */}
        <div className="mt-10 lg:mt-14">
          <ul
            ref={track}
            className="rail-snap flex gap-5 overflow-x-auto px-5 pb-4 md:px-8 lg:overflow-visible lg:px-10 lg:pb-0"
          >
            {tours.map((tour, i) => (
              <li
                key={tour.slug}
                className="w-[80vw] max-w-sm shrink-0 snap-start sm:w-[46vw] lg:w-[26rem]"
              >
                <TourCard
                  tour={tour}
                  priority={i < 2}
                  sizes="(min-width: 1024px) 26rem, (min-width: 640px) 46vw, 80vw"
                />
              </li>
            ))}

            {/* Closing panel, so the rail resolves rather than just stopping. */}
            <li className="flex w-[80vw] max-w-sm shrink-0 snap-start items-center sm:w-[46vw] lg:w-[22rem]">
              <div className="w-full rounded-lg border border-navy-900/15 bg-white/60 p-8">
                <span
                  aria-hidden="true"
                  className="mb-5 block h-0.5 w-12 bg-gold-500"
                />
                <h3 className="text-2xl">Somewhere else in mind?</h3>
                <p className="mt-3 text-sm text-ink-600">
                  Any of these can be arranged privately, on your own dates and for your
                  own group. Tell us where you would like to go.
                </p>
                <Button
                  href="/private-tours"
                  variant="primary"
                  size="sm"
                  className="mt-6"
                >
                  Plan a private tour
                </Button>
              </div>
            </li>
          </ul>
        </div>

        <p className="container-page mt-6 text-sm text-ink-500 lg:hidden">
          Swipe to see more departures.
        </p>
      </div>
    </section>
  );
}
