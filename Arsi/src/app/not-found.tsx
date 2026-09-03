import Link from "next/link";
import { Button } from "@/components/ui/Button";
import { getFeaturedTours } from "@/data/tours";
import { TourCard } from "@/components/ui/TourCard";

export default function NotFound() {
  // Show a few real destinations rather than a dead end.
  const suggestions = getFeaturedTours().slice(0, 3);

  return (
    <>
      <section className="bg-navy-900 py-24 lg:py-32">
        <div className="container-page">
          <span aria-hidden="true" className="mb-6 block h-0.5 w-12 bg-gold-400" />
          <p className="font-display text-2xl text-gold-300">404</p>
          <h1 className="mt-3 max-w-3xl text-4xl text-white sm:text-5xl">
            We could not find that page
          </h1>
          <p className="measure mt-5 text-lg text-white/75">
            The link may be out of date, or the page may have moved when we rebuilt the
            site. Everything is still here, it is just somewhere slightly different.
          </p>
          <div className="mt-9 flex flex-wrap gap-3.5">
            <Button href="/tours" size="lg" variant="secondary">
              Browse all tours
            </Button>
            <Button href="/" size="lg" variant="outline" dark>
              Back to the homepage
            </Button>
          </div>
        </div>
      </section>

      <section className="bg-cream-50 py-16 lg:py-24">
        <div className="container-page">
          <div className="flex flex-wrap items-end justify-between gap-6">
            <h2 className="text-2xl sm:text-3xl">Perhaps you were looking for</h2>
            <Link
              href="/contact"
              className="link-wipe text-sm font-medium text-navy-900"
            >
              Or just ask us
            </Link>
          </div>
          <ul className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {suggestions.map((tour) => (
              <li key={tour.slug}>
                <TourCard tour={tour} />
              </li>
            ))}
          </ul>
        </div>
      </section>
    </>
  );
}
