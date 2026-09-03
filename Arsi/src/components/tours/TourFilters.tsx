"use client";

import { useMemo, useState } from "react";
import { TourCard } from "@/components/ui/TourCard";
import { monthNames, regions, tourMonth } from "@/data/tours";
import type { Tour, TourType } from "@/data/types";
import { cn } from "@/lib/utils";

type TypeFilter = "all" | TourType;
type RegionFilter = "all" | (typeof regions)[number];
type MonthFilter = "all" | number;

/**
 * Client-side filtering for the tours index.
 *
 * Filtering is instant, there is no network call and the whole catalogue is
 * only a dozen entries. The result grid fades in on each change so the swap
 * reads as deliberate rather than as a flicker.
 */
export function TourFilters({ tours }: { tours: Tour[] }) {
  const [type, setType] = useState<TypeFilter>("all");
  const [region, setRegion] = useState<RegionFilter>("all");
  const [month, setMonth] = useState<MonthFilter>("all");

  const visible = useMemo(
    () =>
      tours.filter((tour) => {
        // A tour marked "both" satisfies a filter for either group or private.
        const typeOk = type === "all" || tour.type === type || tour.type === "both";
        const regionOk = region === "all" || tour.region === region;
        const monthOk = month === "all" || tourMonth(tour) === month;
        return typeOk && regionOk && monthOk;
      }),
    [tours, type, region, month],
  );

  // Only offer months that something actually departs in.
  const availableMonths = useMemo(() => {
    const set = new Set<number>();
    tours.forEach((t) => {
      const m = tourMonth(t);
      if (m !== null) set.add(m);
    });
    return [...set].sort((a, b) => a - b);
  }, [tours]);

  const activeCount = [type !== "all", region !== "all", month !== "all"].filter(
    Boolean,
  ).length;

  return (
    <div>
      <div className="space-y-6 border-y border-navy-900/12 py-7">
        <FilterRow label="Type">
          <Chip active={type === "all"} onClick={() => setType("all")}>
            All tours
          </Chip>
          <Chip active={type === "group"} onClick={() => setType("group")}>
            Group
          </Chip>
          <Chip active={type === "private"} onClick={() => setType("private")}>
            Private
          </Chip>
        </FilterRow>

        <FilterRow label="Region">
          <Chip active={region === "all"} onClick={() => setRegion("all")}>
            Everywhere
          </Chip>
          {regions.map((r) => (
            <Chip key={r} active={region === r} onClick={() => setRegion(r)}>
              {r}
            </Chip>
          ))}
        </FilterRow>

        <FilterRow label="Departing">
          <Chip active={month === "all"} onClick={() => setMonth("all")}>
            Any month
          </Chip>
          {availableMonths.map((m) => (
            <Chip key={m} active={month === m} onClick={() => setMonth(m)}>
              {monthNames[m]}
            </Chip>
          ))}
        </FilterRow>
      </div>

      <div className="mt-7 flex flex-wrap items-center justify-between gap-4">
        <p aria-live="polite" className="text-sm text-ink-600">
          Showing {visible.length} of {tours.length} tours
        </p>
        {activeCount > 0 && (
          <button
            type="button"
            onClick={() => {
              setType("all");
              setRegion("all");
              setMonth("all");
            }}
            className="link-wipe min-h-11 text-sm font-medium text-navy-900"
          >
            Clear filters
          </button>
        )}
      </div>

      {/*
        Keying the list on the active filter restarts the CSS fade each time the
        results change, so cards read as replaced rather than silently swapped.
      */}
      <ul
        key={`${type}-${region}-${month}`}
        className="mt-8 grid animate-[filterIn_0.35s_var(--ease-out-quint)_both] gap-6 sm:grid-cols-2 lg:grid-cols-3"
      >
        {visible.map((tour) => (
          <li key={tour.slug}>
            <TourCard tour={tour} />
          </li>
        ))}
      </ul>

      {visible.length === 0 && (
        <div className="mt-10 rounded-lg border border-navy-900/15 bg-white p-10 text-center">
          <h2 className="text-2xl">Nothing matches those filters</h2>
          <p className="measure mx-auto mt-3 text-ink-600">
            Almost every destination we operate can also be arranged as a private tour
            on your own dates. Clear the filters, or tell us where you would like to go.
          </p>
        </div>
      )}
    </div>
  );
}

function FilterRow({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:gap-5">
      <span className="w-24 shrink-0 text-sm font-medium text-navy-900">{label}</span>
      <div role="group" aria-label={label} className="flex flex-wrap gap-2">
        {children}
      </div>
    </div>
  );
}

function Chip({
  active,
  onClick,
  children,
}: {
  active: boolean;
  onClick: () => void;
  children: React.ReactNode;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-pressed={active}
      className={cn(
        "min-h-11 rounded-md border px-4 text-sm transition-colors duration-300",
        active
          ? "border-navy-900 bg-navy-900 text-white"
          : "border-navy-900/20 bg-white text-ink-600 hover:border-navy-900/45 hover:text-navy-900",
      )}
    >
      {children}
    </button>
  );
}
