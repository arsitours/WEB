import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";

import { PageHero } from "@/components/sections/PageHero";
import { EnquiryCta } from "@/components/sections/EnquiryCta";
import { ItineraryTimeline } from "@/components/tours/ItineraryTimeline";
import { TourCard } from "@/components/ui/TourCard";
import { TourTypeBadge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { StaggerGroup } from "@/components/motion/Reveal";
import { JsonLd } from "@/components/JsonLd";
import {
  CalendarIcon,
  CheckIcon,
  ClockIcon,
  CloseIcon,
  DownloadIcon,
  UsersIcon,
} from "@/components/ui/Icons";

import {
  getRelatedTours,
  getTourBySlug,
  registrationSteps,
  standardConditions,
  tours,
} from "@/data/tours";
import { getBrochureBySlug } from "@/data/brochures";
import { breadcrumbSchema, touristTripSchema } from "@/lib/schema";
import { buildMetadata } from "@/lib/seo";
import { formatUSD } from "@/lib/utils";
import { siteConfig, whatsappLink } from "@/data/siteConfig";

export function generateStaticParams() {
  return tours.map((tour) => ({ slug: tour.slug }));
}

export async function generateMetadata({
  params,
}: PageProps<"/tours/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const tour = getTourBySlug(slug);
  if (!tour) return {};

  return buildMetadata({
    title: `${tour.name}, ${tour.dateLabel}`,
    description: tour.summary,
    path: `/tours/${tour.slug}`,
    image: tour.heroImage.src,
  });
}

export default async function TourPage({ params }: PageProps<"/tours/[slug]">) {
  const { slug } = await params;
  const tour = getTourBySlug(slug);
  if (!tour) notFound();

  const related = getRelatedTours(tour.slug);
  const brochure = tour.brochureSlug ? getBrochureBySlug(tour.brochureSlug) : undefined;

  const facts = [
    { icon: CalendarIcon, label: "Dates", value: tour.dateLabel },
    ...(tour.duration
      ? [{ icon: ClockIcon, label: "Duration", value: tour.duration }]
      : []),
    ...(tour.groupSize
      ? [{ icon: UsersIcon, label: "Group size", value: tour.groupSize }]
      : []),
  ];

  return (
    <>
      <JsonLd data={touristTripSchema(tour)} />
      <JsonLd
        data={breadcrumbSchema([
          { name: "Home", path: "/" },
          { name: "Tours", path: "/tours" },
          { name: tour.name, path: `/tours/${tour.slug}` },
        ])}
      />

      <PageHero
        title={tour.name}
        image={tour.heroImage}
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "Tours", href: "/tours" },
          { label: tour.shortName ?? tour.name },
        ]}
      >
        <div className="mt-7 flex flex-wrap items-center gap-3">
          <TourTypeBadge type={tour.type} className="bg-white/95" />
          <span className="text-white/85">{tour.dateLabel}</span>
        </div>
      </PageHero>

      {/* Key facts */}
      <section className="border-b border-navy-900/10 bg-white">
        <div className="container-page">
          <StaggerGroup
            as="ul"
            y={20}
            stagger={0.07}
            className="grid list-none gap-6 py-7 sm:grid-cols-2 lg:grid-cols-4"
          >
            {facts.map((fact) => {
              const Icon = fact.icon;
              return (
                <li
                  key={fact.label}
                  data-stagger-item
                  className="flex items-start gap-3"
                >
                  <Icon className="mt-0.5 size-5 shrink-0 text-gold-600" />
                  <div>
                    <p className="text-sm text-ink-500">{fact.label}</p>
                    <p className="mt-0.5 font-medium text-navy-900">{fact.value}</p>
                  </div>
                </li>
              );
            })}
            <li data-stagger-item className="flex items-start gap-3">
              <CheckIcon className="mt-0.5 size-5 shrink-0 text-green-700" />
              <div>
                <p className="text-sm text-ink-500">Meals</p>
                <p className="mt-0.5 font-medium text-navy-900">Halal throughout</p>
              </div>
            </li>
          </StaggerGroup>
        </div>
      </section>

      {/* Overview + sticky booking panel */}
      <section className="bg-cream-50 py-16 lg:py-24">
        <div className="container-page">
          <div className="grid gap-12 lg:grid-cols-12 lg:gap-12">
            <div className="lg:col-span-7">
              <SectionHeading title="About this tour" as="h2" />
              <div className="measure mt-6 space-y-5 text-ink-600">
                {tour.overview.map((para) => (
                  <p key={para.slice(0, 40)}>{para}</p>
                ))}
              </div>

              <h3 className="mt-12 text-2xl">Where you will go</h3>
              <StaggerGroup
                as="ul"
                y={16}
                stagger={0.04}
                className="mt-5 flex flex-wrap gap-2"
              >
                {tour.highlights.map((highlight) => (
                  <li
                    key={highlight}
                    data-stagger-item
                    className="rounded-md border border-navy-900/15 bg-white px-3.5 py-2 text-sm text-navy-900"
                  >
                    {highlight}
                  </li>
                ))}
              </StaggerGroup>
            </div>

            {/* Booking panel */}
            <aside className="lg:col-span-4 lg:col-start-9">
              <div className="lg:sticky lg:top-28">
                <div className="rounded-xl bg-navy-900 p-7 text-white">
                  <span
                    aria-hidden="true"
                    className="mb-5 block h-0.5 w-10 bg-gold-400"
                  />

                  {tour.pricing.perPersonUSD ? (
                    <>
                      <p className="text-sm text-white/65">
                        Per person, sharing a double or twin room
                      </p>
                      <p className="mt-1 font-display text-4xl text-white">
                        {formatUSD(tour.pricing.perPersonUSD)}
                      </p>
                      {tour.pricing.singleSupplementUSD && (
                        <p className="mt-3 text-sm text-white/65">
                          Single supplement{" "}
                          <span className="text-white">
                            {formatUSD(tour.pricing.singleSupplementUSD)}
                          </span>
                        </p>
                      )}
                    </>
                  ) : (
                    <>
                      <p className="font-display text-2xl text-white">
                        Priced to your trip
                      </p>
                      <p className="mt-3 text-sm text-white/70">{tour.pricing.note}</p>
                    </>
                  )}

                  <div className="mt-7 space-y-3">
                    <Button href="#enquire" variant="secondary" className="w-full">
                      Enquire about this tour
                    </Button>
                    <Button
                      href={whatsappLink(
                        `Assalamu alaikum, I would like to ask about the ${tour.name} tour (${tour.dateLabel}).`,
                      )}
                      variant="outline"
                      dark
                      className="w-full"
                    >
                      WhatsApp us about it
                    </Button>
                  </div>

                  {brochure && (
                    <div className="mt-6 border-t border-white/15 pt-6">
                      {brochure.available ? (
                        <Button
                          href={brochure.file}
                          download
                          variant="ghost"
                          dark
                          className="w-full justify-start px-0"
                        >
                          <DownloadIcon className="size-5 text-gold-400" />
                          Download the tour guide
                        </Button>
                      ) : (
                        <p className="text-sm text-white/65">
                          A printable tour guide for this departure is available on
                          request, ask us by{" "}
                          <a
                            href={whatsappLink(
                              `Assalamu alaikum, please could you send me the tour guide for ${tour.name}?`,
                            )}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="link-wipe text-gold-300"
                          >
                            WhatsApp
                          </a>{" "}
                          or{" "}
                          <a
                            href={`mailto:${siteConfig.contact.email}?subject=${encodeURIComponent(
                              `Tour guide request, ${tour.name}`,
                            )}`}
                            className="link-wipe text-gold-300"
                          >
                            email
                          </a>
                          .
                        </p>
                      )}
                    </div>
                  )}
                </div>
              </div>
            </aside>
          </div>
        </div>
      </section>

      {/* Itinerary */}
      <section className="bg-white py-16 lg:py-24">
        <div className="container-page">
          <div className="lg:max-w-4xl">
            <ItineraryTimeline
              days={tour.itinerary}
              isPlaceholder={tour.itineraryIsPlaceholder}
            />
          </div>
        </div>
      </section>

      {/* Included / not included */}
      <section className="bg-cream-100 py-16 lg:py-24">
        <div className="container-page">
          <SectionHeading title="What is included" as="h2" className="max-w-2xl" />

          <div className="mt-10 grid gap-10 lg:grid-cols-2 lg:gap-16">
            <div>
              <h3 className="flex items-center gap-2.5 text-xl text-green-800">
                <CheckIcon className="size-5" />
                Included in the price
              </h3>
              <ul className="mt-5 space-y-3.5">
                {tour.included.map((item) => (
                  <li key={item} className="flex gap-3.5 text-ink-600">
                    <CheckIcon className="mt-1 size-4 shrink-0 text-green-700" />
                    <span className="text-sm sm:text-base">{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h3 className="flex items-center gap-2.5 text-xl text-ink-600">
                <CloseIcon className="size-5" />
                Not included
              </h3>
              <ul className="mt-5 space-y-3.5">
                {tour.notIncluded.map((item) => (
                  <li key={item} className="flex gap-3.5 text-ink-600">
                    <CloseIcon className="mt-1 size-4 shrink-0 text-ink-400" />
                    <span className="text-sm sm:text-base">{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {tour.hotels && tour.hotels.length > 0 && (
            <div className="mt-14 border-t border-navy-900/12 pt-10">
              <h3 className="text-xl">Where you will stay</h3>
              <ul className="mt-5 grid gap-2.5 sm:grid-cols-2 lg:grid-cols-3">
                {tour.hotels.map((hotel) => (
                  <li key={hotel} className="text-sm text-ink-600">
                    {hotel}
                  </li>
                ))}
              </ul>
              <p className="mt-4 text-sm text-ink-500">
                Or hotels of the same category, subject to availability at the time of
                booking.
              </p>
            </div>
          )}
        </div>
      </section>

      {/* Registration and conditions */}
      <section className="bg-cream-50 py-16 lg:py-24">
        <div className="container-page">
          <div className="grid gap-12 lg:grid-cols-2 lg:gap-16">
            <div>
              <SectionHeading title="How to register" as="h2" />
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

              <div className="mt-8 flex flex-wrap gap-3">
                <Button href="#enquire" variant="primary">
                  Send an enquiry
                </Button>
                <Button
                  href={whatsappLink(
                    `Assalamu alaikum, I would like to register for the ${tour.name} tour (${tour.dateLabel}).`,
                  )}
                  variant="outline"
                >
                  Register by WhatsApp
                </Button>
              </div>
            </div>

            <div>
              <SectionHeading title="Before you book" as="h2" />
              <ul className="mt-8 space-y-4">
                {standardConditions.map((condition) => (
                  <li key={condition} className="flex gap-3.5">
                    <span
                      aria-hidden="true"
                      className="mt-3 block h-px w-5 shrink-0 bg-gold-500"
                    />
                    <span className="text-ink-600">{condition}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Related tours */}
      {related.length > 0 && (
        <section className="bg-cream-100 py-16 lg:py-24">
          <div className="container-page">
            <div className="flex flex-wrap items-end justify-between gap-6">
              <SectionHeading title="You might also consider" as="h2" />
              <Link
                href="/tours"
                className="link-wipe text-sm font-medium text-navy-900"
              >
                All tours
              </Link>
            </div>
            <StaggerGroup
              as="ul"
              className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3"
            >
              {related.map((other) => (
                <li key={other.slug} data-stagger-item>
                  <TourCard tour={other} />
                </li>
              ))}
            </StaggerGroup>
          </div>
        </section>
      )}

      <EnquiryCta
        title={`Enquire about ${tour.shortName ?? tour.name}`}
        intro="Tell us who is travelling and when, and we will confirm availability and send you the full details."
        defaultInterest={tour.name}
      />
    </>
  );
}
