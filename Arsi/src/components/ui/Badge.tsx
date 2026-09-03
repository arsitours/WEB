import { cn } from "@/lib/utils";
import type { TourType } from "@/data/types";

/** How each tour type is described to travellers. */
export const tourTypeLabel: Record<TourType, string> = {
  group: "Group tour",
  private: "Private tour",
  both: "Group or private",
};

const tone = {
  /* Green is the trust signal, reserved for fixed group departures. */
  group:
    "bg-green-100 text-green-800 border-green-700/25" /* Navy for private, which is the flexible option. */,
  private:
    "bg-navy-900/[0.07] text-navy-800 border-navy-900/20" /* Gold for tours available either way. */,
  both: "bg-gold-100 text-gold-700 border-gold-500/35",
} satisfies Record<TourType, string>;

export function TourTypeBadge({
  type,
  className,
}: {
  type: TourType;
  className?: string;
}) {
  return (
    <span
      className={cn(
        "inline-flex items-center rounded-sm border px-2.5 py-1 text-xs font-medium",
        tone[type],
        className,
      )}
    >
      {tourTypeLabel[type]}
    </span>
  );
}

export function Badge({
  children,
  className,
  dark = false,
}: {
  children: React.ReactNode;
  className?: string;
  dark?: boolean;
}) {
  return (
    <span
      className={cn(
        "inline-flex items-center rounded-sm border px-2.5 py-1 text-xs font-medium",
        dark
          ? "border-white/25 bg-white/10 text-white"
          : "border-navy-900/15 bg-white text-navy-800",
        className,
      )}
    >
      {children}
    </span>
  );
}
