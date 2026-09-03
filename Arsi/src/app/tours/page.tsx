import type { Metadata } from "next";
import { PageHero } from "@/components/sections/PageHero";
import { TourFilters } from "@/components/tours/TourFilters";
import { EnquiryCta } from "@/components/sections/EnquiryCta";
import { JsonLd } from "@/components/JsonLd";
import { breadcrumbSchema } from "@/lib/schema";
import { buildMetadata } from "@/lib/seo";
import { getSortedTours } from "@/data/tours";

export const metadata: Metadata = buildMetadata({
  title: "All Tours",
  description:
    "Every halal tour we operate, group departures on fixed 2026 dates and private tours you can take any time of year. Jordan and Jerusalem, Morocco and Andalusia, Uzbekistan, Egypt, Turkey, the Balkans and more.",
  path: "/tours",
});

export default function ToursPage() {
  const tours = getSortedTours();

  return (
    <>
      <JsonLd
        data={breadcrumbSchema([
          { name: "Home", path: "/" },
          { name: "Tours", path: "/tours" },
        ])}
      />

      <PageHero
        title="Our tours"
        breadcrumbs={[{ label: "Home", href: "/" }, { label: "Tours" }]}
        intro={
          <p>
            Group departures run on fixed dates with ten to twenty travellers. Private
            tours run whenever suits you, for any number of people. Several destinations
            are available either way.
          </p>
        }
      />

      <section className="bg-cream-50 py-14 lg:py-20">
        <div className="container-page">
          <TourFilters tours={tours} />
        </div>
      </section>

      <EnquiryCta
        title="Not sure which tour is right for you?"
        intro="Tell us who is travelling, roughly when, and what matters most to you. We will suggest the departures that genuinely fit rather than the ones we most want to fill."
      />
    </>
  );
}
