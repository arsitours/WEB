"use client";

import { useEffect, useRef, useState } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ChevronDownIcon } from "@/components/ui/Icons";
import type { ItineraryDay } from "@/data/types";
import { cn } from "@/lib/utils";

/**
 * The day-by-day itinerary.
 *
 * A gold line runs down the timeline and draws itself in as the section
 * scrolls, using stroke-dashoffset on an SVG so it stays crisp at any height.
 * Each day expands for the detail.
 *
 * Panels collapse by setting their grid row track to 0fr rather than by a
 * measured height, and stay mounted, so an open day can never end up rendered
 * at zero height.
 *
 * This is the element travellers spend the most time with, so it is built
 * mobile-first: the line sits in a narrow gutter on small screens and the day
 * marker never crowds the text.
 */
export function ItineraryTimeline({
  days,
  isPlaceholder,
}: {
  days: ItineraryDay[];
  isPlaceholder: boolean;
}) {
  const root = useRef<HTMLDivElement>(null);
  const line = useRef<SVGLineElement>(null);

  // The first day starts open so the pattern is obvious without a click.
  const [open, setOpen] = useState<Set<number>>(() => new Set([days[0]?.day]));

  const toggle = (day: number) =>
    setOpen((prev) => {
      const next = new Set(prev);
      if (next.has(day)) next.delete(day);
      else next.add(day);
      return next;
    });

  const allOpen = open.size === days.length;

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    gsap.registerPlugin(ScrollTrigger);

    const ctx = gsap.context(() => {
      const el = line.current;
      const wrap = root.current;
      if (!el || !wrap) return;

      const length = wrap.getBoundingClientRect().height;
      gsap.set(el, {
        attr: { "stroke-dasharray": length, "stroke-dashoffset": length },
      });

      gsap.to(el, {
        attr: { "stroke-dashoffset": 0 },
        ease: "none",
        scrollTrigger: {
          trigger: wrap,
          start: "top 78%",
          end: "bottom 65%",
          scrub: 0.5,
          invalidateOnRefresh: true,
        },
      });
    }, root);

    return () => ctx.revert();
  }, [days.length]);

  // Opening a day changes the section height, so the trigger must be remeasured
  // once the collapse transition has finished.
  useEffect(() => {
    const id = window.setTimeout(() => ScrollTrigger.refresh(), 450);
    return () => window.clearTimeout(id);
  }, [open]);

  return (
    <div>
      <div className="mb-6 flex flex-wrap items-center justify-between gap-4">
        <h2 className="text-3xl">Day by day</h2>
        <button
          type="button"
          onClick={() => setOpen(allOpen ? new Set() : new Set(days.map((d) => d.day)))}
          className="link-wipe min-h-11 text-sm font-medium text-navy-900"
        >
          {allOpen ? "Collapse all days" : "Expand all days"}
        </button>
      </div>

      {isPlaceholder && (
        <p className="mb-8 rounded-md border border-gold-500/45 bg-gold-100 px-4 py-3.5 text-sm text-gold-700">
          This day-by-day plan is indicative and shows how the tour is usually
          structured. The confirmed itinerary is sent with your booking and may differ
          in the order of days.
        </p>
      )}

      <div ref={root} className="relative">
        {/* The drawn line, in the gutter to the left of the days. */}
        <svg
          aria-hidden="true"
          className="pointer-events-none absolute left-[11px] top-2 h-full w-0.5 overflow-visible sm:left-[15px]"
          preserveAspectRatio="none"
        >
          <line
            x1="1"
            y1="0"
            x2="1"
            y2="100%"
            stroke="var(--color-navy-900)"
            strokeOpacity="0.12"
            strokeWidth="2"
          />
          <line
            ref={line}
            x1="1"
            y1="0"
            x2="1"
            y2="100%"
            stroke="var(--color-gold-500)"
            strokeWidth="2"
          />
        </svg>

        <ol className="space-y-1">
          {days.map((day) => {
            const isOpen = open.has(day.day);
            return (
              <li key={day.day} className="relative pl-10 sm:pl-14">
                {/* Day marker sitting on the line */}
                <span
                  aria-hidden="true"
                  className={cn(
                    "absolute left-0 top-3.5 flex size-6 items-center justify-center rounded-full border-2 text-[11px] font-semibold transition-colors duration-300 sm:size-8 sm:text-xs",
                    isOpen
                      ? "border-gold-500 bg-gold-500 text-navy-900"
                      : "border-navy-900/20 bg-cream-50 text-ink-500",
                  )}
                >
                  {day.day}
                </span>

                <div className="border-b border-navy-900/10">
                  <button
                    type="button"
                    onClick={() => toggle(day.day)}
                    aria-expanded={isOpen}
                    aria-controls={`day-${day.day}-panel`}
                    id={`day-${day.day}-button`}
                    className="flex w-full items-start justify-between gap-4 py-4 text-left"
                  >
                    <span>
                      <span className="block text-xs font-medium text-gold-700">
                        Day {day.day}
                        {day.date ? `, ${day.date}` : ""}
                      </span>
                      <span className="mt-1 block font-display text-lg text-navy-900 sm:text-xl">
                        {day.title}
                      </span>
                    </span>
                    <ChevronDownIcon
                      className={cn(
                        "mt-2 size-5 shrink-0 text-gold-600 transition-transform duration-400 ease-[var(--ease-out-quint)]",
                        isOpen && "rotate-180",
                      )}
                    />
                  </button>

                  <div
                    id={`day-${day.day}-panel`}
                    role="region"
                    aria-labelledby={`day-${day.day}-button`}
                    className="disclosure"
                    data-open={isOpen}
                  >
                    <div>
                      <div className="pb-5">
                        <p className="measure text-ink-600">{day.description}</p>
                        {(day.meals || day.overnight) && (
                          <dl className="mt-4 flex flex-col gap-2 text-sm sm:flex-row sm:gap-8">
                            {day.meals && (
                              <div className="flex gap-2">
                                <dt className="text-ink-500">Meals:</dt>
                                <dd className="text-navy-900">{day.meals}</dd>
                              </div>
                            )}
                            {day.overnight && (
                              <div className="flex gap-2">
                                <dt className="text-ink-500">Overnight:</dt>
                                <dd className="text-navy-900">{day.overnight}</dd>
                              </div>
                            )}
                          </dl>
                        )}
                      </div>
                    </div>
                  </div>
                </div>
              </li>
            );
          })}
        </ol>
      </div>
    </div>
  );
}
