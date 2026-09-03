import Image from "next/image";
import Link from "next/link";
import type { Tour } from "@/data/types";
import { TourTypeBadge } from "@/components/ui/Badge";
import { StarMotif } from "@/components/ui/GeometricMotif";
import { formatUSD, cn } from "@/lib/utils";

/**
 * A tour, as a card.
 *
 * The whole card is one link. The image scales gently on hover, the title
 * picks up a gold underline, and a hairline gold rule draws in across the top
 * edge, the same device that opens every section on the site, so the card
 * reads as this brand's rather than as a stock card pattern.
 */
export function TourCard({
  tour,
  className,
  priority = false,
  sizes = "(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 88vw",
}: {
  tour: Tour;
  className?: string;
  priority?: boolean;
  sizes?: string;
}) {
  return (
    <article className={cn("group h-full", className)}>
      <Link
        href={`/tours/${tour.slug}`}
        className="relative flex h-full flex-col overflow-hidden rounded-lg bg-white shadow-[var(--shadow-card)] transition-[transform,box-shadow] duration-[400ms] ease-[var(--ease-expo-out)] hover:-translate-y-1.5 hover:shadow-[var(--shadow-lift)]"
      >
        <span
          aria-hidden="true"
          className="absolute inset-x-0 top-0 z-10 h-0.5 origin-left scale-x-0 bg-gold-500 transition-transform duration-500 ease-[var(--ease-expo-out)] group-hover:scale-x-100"
        />

        <div className="relative aspect-[3/2] overflow-hidden bg-navy-900">
          <Image
            src={tour.heroImage.src}
            alt={tour.heroImage.alt}
            fill
            priority={priority}
            sizes={sizes}
            className="object-cover transition-transform duration-[700ms] ease-[var(--ease-expo-out)] group-hover:scale-[1.06]"
          />
          <div className="absolute left-3 top-3">
            <TourTypeBadge type={tour.type} className="bg-white/95 backdrop-blur-sm" />
          </div>
          <StarMotif
            className={cn(
              "absolute bottom-2.5 right-2.5 size-6 text-white/0 transition-[color,opacity] duration-500",
              "opacity-0 group-hover:text-white/80 group-hover:opacity-100",
            )}
          />
        </div>

        <div className="flex flex-1 flex-col p-5 sm:p-6">
          <p className="text-sm font-medium text-gold-700">{tour.dateLabel}</p>

          <h3 className="mt-2 text-xl">
            <span className="bg-[linear-gradient(currentColor,currentColor)] bg-[length:0%_1px] bg-left-bottom bg-no-repeat transition-[background-size] duration-500 ease-[var(--ease-out-quint)] group-hover:bg-[length:100%_1px]">
              {tour.shortName ?? tour.name}
            </span>
          </h3>

          <p className="mt-3 flex-1 text-sm text-ink-600">{tour.summary}</p>

          <div className="mt-5 flex items-end justify-between gap-4 border-t border-navy-900/10 pt-4">
            <span className="text-sm text-ink-500">{tour.duration ?? tour.region}</span>
            {tour.pricing.perPersonUSD ? (
              <span className="text-right text-sm text-ink-500">
                from{" "}
                <span className="text-base font-semibold text-navy-900">
                  {formatUSD(tour.pricing.perPersonUSD)}
                </span>
              </span>
            ) : (
              <span className="text-sm text-ink-500">Price on request</span>
            )}
          </div>
        </div>
      </Link>
    </article>
  );
}
