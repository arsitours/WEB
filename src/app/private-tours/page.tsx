import type { Metadata } from "next";
import { PageHero } from "@/components/sections/PageHero";
import { InquiryCta } from "@/components/sections/InquiryCta";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { TourCard } from "@/components/ui/TourCard";
import { JsonLd } from "@/components/JsonLd";
import { breadcrumbSchema } from "@/lib/schema";
import { buildMetadata } from "@/lib/seo";
import { getSortedTours } from "@/data/tours";

export const metadata: Metadata = buildMetadata({
  title: "Private & Custom Tours",
  description:
    "Private halal tours arranged any time of year for any number of people. Tailor-made itineraries for couples, families and groups of friends, built around your dates and your pace.",
  path: "/private-tours",
});

const reasons = [
  {
    title: "Your dates, not ours",
    body: "School holidays, a family reunion, the week either side of Ramadan, a private tour runs whenever it suits you rather than when a group fills.",
  },
  {
    title: "Your group only",
    body: "Two of you or twenty. The vehicle, the guide and the itinerary are yours, and you are not waiting for anyone else at the coach door.",
  },
  {
    title: "Your pace",
    body: "Slow down where it matters and skip what does not interest you. Families with young children and travellers with limited mobility particularly benefit from this.",
  },
  {
    title: "The same standards",
    body: "Halal meals throughout, hotels chosen for location, and an English-speaking Muslim guide, exactly as on our group departures.",
  },
];

const process = [
  {
    title: "Tell us the outline",
    body: "Where you would like to go, roughly when, how many are travelling and what matters most to you.",
  },
  {
    title: "We draft an itinerary",
    body: "A day-by-day plan with suggested hotels and a full costing, usually within a few days.",
  },
  {
    title: "We refine it together",
    body: "Change the pace, swap a city, add or remove nights. There is no charge for revisions at this stage.",
  },
  {
    title: "We confirm and arrange",
    body: "Once you are happy we book everything, hotels, guides, transfers, entrances and flights if you need them.",
  },
];

export default function PrivateToursPage() {
  const privateTours = getSortedTours().filter(
    (t) => t.type === "private" || t.type === "both",
  );

  return (
    <>
      <JsonLd
        data={breadcrumbSchema([
          { name: "Home", path: "/" },
          { name: "Private Tours", path: "/private-tours" },
        ])}
      />

      <PageHero
        title="Private & custom tours"
        breadcrumbs={[{ label: "Home", href: "/" }, { label: "Private Tours" }]}
        image={{
          src: "/images/destinations/jordan-petra.webp",
          alt: "The Treasury at Petra seen from the Siq",
        }}
        intro={
          <p>
            Designed for couples, families and groups of friends, and operated any time
            of the year you wish.
          </p>
        }
      />

      <section className="bg-cream-50 py-20 lg:py-28">
        <div className="container-page">
          <SectionHeading title="Why travel privately" className="max-w-2xl" as="h2" />
          <ul className="mt-12 grid gap-x-12 gap-y-10 lg:grid-cols-2">
            {reasons.map((reason) => (
              <li key={reason.title} className="border-t border-navy-900/12 pt-6">
                <h3 className="text-xl">{reason.title}</h3>
                <p className="measure mt-3 text-ink-600">{reason.body}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* The process, genuinely a sequence, so numbered */}
      <section className="bg-navy-900 py-20 lg:py-28">
        <div className="container-page">
          <SectionHeading
            title="How we build it"
            intro="From first message to confirmed booking, usually inside two weeks."
            className="max-w-2xl"
            dark
            as="h2"
          />
          <ol className="mt-12 grid gap-x-10 gap-y-10 sm:grid-cols-2 lg:grid-cols-4">
            {process.map((step, i) => (
              <li key={step.title} className="border-t border-white/15 pt-6">
                <span className="font-display text-3xl text-gold-400">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <h3 className="mt-3 text-xl text-white">{step.title}</h3>
                <p className="mt-2.5 text-sm text-white/70">{step.body}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="bg-cream-100 py-20 lg:py-28">
        <div className="container-page">
          <SectionHeading
            title="Available as a private tour"
            intro="These destinations can all be arranged privately. If somewhere you have in mind is not listed, ask anyway, the list is not exhaustive."
            className="max-w-2xl"
            as="h2"
          />
          <ul className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {privateTours.map((tour) => (
              <li key={tour.slug}>
                <TourCard tour={tour} />
              </li>
            ))}
          </ul>
        </div>
      </section>

      <InquiryCta
        title="Tell us what you have in mind"
        intro="Where you would like to go, roughly when, and how many are travelling. We will come back with a draft itinerary and a full costing, there is no obligation and no charge for the planning."
      />
    </>
  );
}
