import type { Metadata } from "next";
import { PageHero } from "@/components/sections/PageHero";
import { InquiryCta } from "@/components/sections/InquiryCta";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { HotelIcon, PlaneIcon, ShipIcon } from "@/components/ui/Icons";
import { JsonLd } from "@/components/JsonLd";
import { breadcrumbSchema } from "@/lib/schema";
import { buildMetadata } from "@/lib/seo";

export const metadata: Metadata = buildMetadata({
  title: "More Than Just Tours",
  description:
    "Hotel bookings worldwide, cruises all over the world, and international air tickets from any city in the US or Canada, arranged whether or not you are travelling on one of our tours.",
  path: "/services",
});

const services = [
  {
    icon: HotelIcon,
    title: "Hotel bookings worldwide",
    body: "We book hotels anywhere in the world, at rates we can usually better than the public ones. This is available whether or not you are travelling on one of our tours, plenty of our clients use us purely for this.",
    points: [
      "Any destination, any star rating",
      "Family rooms and connecting rooms arranged properly",
      "Advice on which area of a city actually suits you",
    ],
  },
  {
    icon: ShipIcon,
    title: "Cruises all over the world",
    body: "Nile cruises, Mediterranean sailings, Caribbean and longer ocean itineraries. We will talk you through which lines handle dietary requirements well and which do not.",
    points: [
      "Nile cruises, including as part of our Egypt tour",
      "Mediterranean and northern European sailings",
      "Honest guidance on halal provision on board",
    ],
  },
  {
    icon: PlaneIcon,
    title: "International air tickets",
    body: "From any city in the United States or Canada. Booked separately from your tour so you can depart from wherever suits you, and quoted alongside it so you can see the full cost.",
    points: [
      "Any departure city in the US or Canada",
      "Group fares where the numbers justify them",
      "Quoted alongside your tour, invoiced separately",
    ],
  },
];

export default function ServicesPage() {
  return (
    <>
      <JsonLd
        data={breadcrumbSchema([
          { name: "Home", path: "/" },
          { name: "Services", path: "/services" },
        ])}
      />

      <PageHero
        title="More than just tours"
        breadcrumbs={[{ label: "Home", href: "/" }, { label: "Services" }]}
        intro={
          <p>
            We also arrange the parts of a trip that have nothing to do with a group
            departure. Ask us for a price, we are usually competitive.
          </p>
        }
      />

      <section className="bg-cream-50 py-20 lg:py-28">
        <div className="container-page">
          <ul className="grid gap-12 lg:gap-16">
            {services.map((service) => {
              const Icon = service.icon;
              return (
                <li
                  key={service.title}
                  className="grid gap-6 border-t border-navy-900/12 pt-8 lg:grid-cols-12 lg:gap-12"
                >
                  <div className="lg:col-span-4">
                    <Icon className="size-8 text-gold-600" />
                    <h2 className="mt-4 text-2xl">{service.title}</h2>
                  </div>
                  <div className="lg:col-span-7 lg:col-start-6">
                    <p className="measure text-lg text-ink-600">{service.body}</p>
                    <ul className="mt-5 space-y-2.5">
                      {service.points.map((point) => (
                        <li key={point} className="flex gap-3.5 text-ink-600">
                          <span
                            aria-hidden="true"
                            className="mt-3 block h-px w-5 shrink-0 bg-gold-500"
                          />
                          <span className="text-sm sm:text-base">{point}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </li>
              );
            })}
          </ul>
        </div>
      </section>

      <section className="bg-cream-100 py-16 lg:py-20">
        <div className="container-page">
          <SectionHeading
            title="Competitive prices, and a person to talk to"
            intro="Because we book across all of these every week, we can usually do better than an online rate, and if we cannot, we will tell you to book it yourself."
            align="center"
            className="mx-auto max-w-2xl"
            as="h2"
          />
        </div>
      </section>

      <InquiryCta
        title="Ask us for a price"
        intro="Tell us what you need, a hotel, a cruise, flights, or all three, and we will come back with a quote."
      />
    </>
  );
}
