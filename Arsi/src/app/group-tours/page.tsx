import type { Metadata } from "next";
import Link from "next/link";
import { PageHero } from "@/components/sections/PageHero";
import { EnquiryCta } from "@/components/sections/EnquiryCta";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { TourTypeBadge } from "@/components/ui/Badge";
import { JsonLd } from "@/components/JsonLd";
import { breadcrumbSchema } from "@/lib/schema";
import { buildMetadata } from "@/lib/seo";
import { getSortedTours, registrationSteps } from "@/data/tours";

export const metadata: Metadata = buildMetadata({
  title: "Group Tours",
  description:
    "How our halal group tours work: fixed departure dates, ten to twenty travellers, an experienced Muslim tour leader throughout, and the full 2026 departure calendar.",
  path: "/group-tours",
});

const howItWorks = [
  {
    title: "A fixed departure date",
    body: "Every group tour runs on set dates published a year ahead. You book onto a departure rather than designing a trip, which is what keeps the price down.",
  },
  {
    title: "Ten to twenty travellers",
    body: "Families, couples and solo travellers together. Large enough to be economical, small enough that everyone knows each other by the third day.",
  },
  {
    title: "A tour leader throughout",
    body: "Not just a local guide who meets you at each site. Our leader travels with the group for the whole tour, handles every check-in and entrance ticket, plans the day around prayer times, and is the person you call at any hour.",
  },
  {
    title: "Everything planned in advance",
    body: "Hotels, transfers, entrance fees and halal meals are all arranged before you leave home. You arrive and the trip simply happens.",
  },
];

export default function GroupToursPage() {
  const departures = getSortedTours().filter(
    (t) => (t.type === "group" || t.type === "both") && t.startDate,
  );

  return (
    <>
      <JsonLd
        data={breadcrumbSchema([
          { name: "Home", path: "/" },
          { name: "Group Tours", path: "/group-tours" },
        ])}
      />

      <PageHero
        title="Group tours"
        breadcrumbs={[{ label: "Home", href: "/" }, { label: "Group Tours" }]}
        intro={
          <p>
            Travel with like-minded people on fixed dates, with everything arranged and
            an experienced tour leader alongside you throughout.
          </p>
        }
      />

      {/* How they work */}
      <section className="bg-cream-50 py-20 lg:py-28">
        <div className="container-page">
          <SectionHeading
            title="How a group tour works"
            className="max-w-2xl"
            as="h2"
          />
          <ol className="mt-12 grid gap-x-12 gap-y-10 lg:grid-cols-2">
            {howItWorks.map((item, i) => (
              <li key={item.title} className="flex gap-5">
                <span className="flex size-9 shrink-0 items-center justify-center rounded-full border border-gold-500 text-sm font-semibold text-gold-700">
                  {i + 1}
                </span>
                <div>
                  <h3 className="text-xl">{item.title}</h3>
                  <p className="measure mt-2.5 text-ink-600">{item.body}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* 2026 departure calendar */}
      <section className="bg-white py-20 lg:py-28">
        <div className="container-page">
          <SectionHeading
            title="The 2026 departure calendar"
            intro="Group departures fill from the front. If a date matters to you, it is worth securing your place early."
            className="max-w-2xl"
            as="h2"
          />

          <div className="mt-10 overflow-x-auto">
            <table className="w-full min-w-[36rem] border-collapse text-left">
              <caption className="sr-only">
                ARS I-Tours 2026 group departure dates
              </caption>
              <thead>
                <tr className="border-b border-navy-900/20">
                  <th
                    scope="col"
                    className="py-3 pr-4 text-sm font-semibold text-navy-900"
                  >
                    Tour
                  </th>
                  <th
                    scope="col"
                    className="py-3 pr-4 text-sm font-semibold text-navy-900"
                  >
                    Dates
                  </th>
                  <th
                    scope="col"
                    className="py-3 pr-4 text-sm font-semibold text-navy-900"
                  >
                    Duration
                  </th>
                  <th scope="col" className="py-3 text-sm font-semibold text-navy-900">
                    Type
                  </th>
                </tr>
              </thead>
              <tbody>
                {departures.map((tour) => (
                  <tr
                    key={tour.slug}
                    className="border-b border-navy-900/10 transition-colors hover:bg-cream-50"
                  >
                    <th scope="row" className="pr-4 font-normal">
                      <Link
                        href={`/tours/${tour.slug}`}
                        className="link-wipe block py-4 font-display text-lg text-navy-900"
                      >
                        {tour.shortName ?? tour.name}
                      </Link>
                    </th>
                    <td className="py-4 pr-4 text-sm text-ink-600">{tour.dateLabel}</td>
                    <td className="py-4 pr-4 text-sm text-ink-600">
                      {tour.duration ?? ", "}
                    </td>
                    <td className="py-4">
                      <TourTypeBadge type={tour.type} />
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <p className="mt-6 text-sm text-ink-500">
            Dates shown are for the tour programme. Departure from North America is
            usually the day before. Several of these destinations can also be arranged
            as a{" "}
            <Link href="/private-tours" className="link-wipe text-navy-900">
              private tour
            </Link>{" "}
            on your own dates.
          </p>
        </div>
      </section>

      {/* Joining */}
      <section className="bg-cream-100 py-20 lg:py-28">
        <div className="container-page">
          <div className="grid gap-12 lg:grid-cols-2 lg:gap-16">
            <div>
              <SectionHeading title="Joining a departure" as="h2" />
              <ol className="mt-8 space-y-6">
                {registrationSteps.map((step, i) => (
                  <li key={step} className="flex gap-5">
                    <span className="flex size-8 shrink-0 items-center justify-center rounded-full border border-gold-500 text-sm font-semibold text-gold-700">
                      {i + 1}
                    </span>
                    <p className="pt-1 text-ink-600">{step}</p>
                  </li>
                ))}
              </ol>
            </div>

            <div>
              <SectionHeading title="Travelling on your own" as="h2" />
              <div className="measure mt-6 space-y-4 text-ink-600">
                <p>
                  Solo travellers are welcome and join most of our departures. You will
                  be with a small group of people in much the same position.
                </p>
                <p>
                  If you are happy to share a room we will do our best to pair you with
                  another solo traveller of the same gender. If you would prefer a room
                  to yourself, the single supplement is stated on each tour page.
                </p>
                <p>We never place unrelated men and women in the same room.</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <EnquiryCta
        title="Secure your place on a 2026 departure"
        intro="Tell us which departure interests you and how many are travelling. We will confirm availability and hold your place while you decide."
      />
    </>
  );
}
