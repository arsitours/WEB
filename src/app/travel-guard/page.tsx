import type { Metadata } from "next";
import Link from "next/link";
import { PageHero } from "@/components/sections/PageHero";
import { InquiryCta } from "@/components/sections/InquiryCta";
import { Button } from "@/components/ui/Button";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { ShieldIcon, ArrowIcon } from "@/components/ui/Icons";
import { JsonLd } from "@/components/JsonLd";
import { breadcrumbSchema } from "@/lib/schema";
import { buildMetadata } from "@/lib/seo";
import { siteConfig, travelGuardUrl } from "@/data/siteConfig";

export const metadata: Metadata = buildMetadata({
  title: "Travel Guard Insurance",
  description:
    "Arrange travel insurance for your tour through Travel Guard. Cover for trip cancellation, medical expenses, baggage and delays, quoted and purchased directly with the insurer.",
  path: "/travel-guard",
});

const covers = [
  {
    title: "Trip cancellation and interruption",
    body: "If you have to cancel for a covered reason, or come home early, your prepaid costs can be reimbursed. This is the single most valuable part of a policy on a tour booked months ahead.",
  },
  {
    title: "Emergency medical and evacuation",
    body: "Medical treatment abroad, and transport to a suitable hospital or home, are rarely covered by a domestic health plan once you leave the country.",
  },
  {
    title: "Baggage and personal effects",
    body: "Cover for luggage that is delayed, damaged or lost in transit, which on a multi-country itinerary with several flights is not a remote risk.",
  },
  {
    title: "Travel delay",
    body: "Meals and accommodation when a delayed flight costs you a night, plus help rejoining the group if you miss a connection.",
  },
];

export default function TravelGuardPage() {
  return (
    <>
      <JsonLd
        data={breadcrumbSchema([
          { name: "Home", path: "/" },
          { name: "Travel Guard", path: "/travel-guard" },
        ])}
      />

      <PageHero
        title="Travel Guard insurance"
        breadcrumbs={[{ label: "Home", href: "/" }, { label: "Travel Guard" }]}
        intro={
          <p>
            We strongly recommend insuring your trip, and we recommend doing it on the
            day you book rather than later. Most policies only cover cancellation from
            the date of purchase.
          </p>
        }
      >
        <div className="mt-8">
          <Button href={travelGuardUrl} variant="secondary" size="lg">
            <ShieldIcon className="size-5" />
            Get a Travel Guard quote
          </Button>
        </div>
      </PageHero>

      {/* Why insure */}
      <section className="bg-cream-50 py-20 lg:py-28">
        <div className="container-page">
          <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
            <div className="lg:col-span-5">
              <SectionHeading
                title="Why we recommend it"
                intro="A tour is usually booked six to twelve months ahead, and paid for well before you travel. Insurance is what protects that money if something changes."
                as="h2"
              />
            </div>

            <div className="lg:col-span-6 lg:col-start-7">
              <div className="measure space-y-5 text-ink-600">
                <p>
                  We do not sell insurance and we earn nothing from telling you to buy
                  it. We recommend it because we have seen what happens without it: a
                  family illness two weeks before departure, a passport problem, a
                  hospital bill in a country where a domestic health plan does not
                  reach.
                </p>
                <p>
                  Travel Guard is the provider we point travellers to. You buy the
                  policy directly from them, and any claim is between you and the
                  insurer. Please read what a policy does and does not cover before you
                  buy, and ask them rather than us about the detail, as they are the
                  ones who can answer it properly.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* What a policy typically covers */}
      <section className="bg-white py-20 lg:py-28">
        <div className="container-page">
          <SectionHeading
            title="What a policy typically covers"
            intro="Exact cover depends on the plan you choose. This is a general guide, not a description of any particular policy."
            className="max-w-2xl"
            as="h2"
          />
          <ul className="mt-12 grid gap-x-12 gap-y-10 lg:grid-cols-2">
            {covers.map((cover) => (
              <li key={cover.title} className="border-t border-navy-900/12 pt-6">
                <h3 className="text-xl">{cover.title}</h3>
                <p className="measure mt-3 text-ink-600">{cover.body}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Buy */}
      <section className="bg-navy-900 py-20 lg:py-28">
        <div className="container-page">
          <div className="grid gap-10 lg:grid-cols-12 lg:gap-16">
            <div className="lg:col-span-7">
              <span aria-hidden="true" className="mb-6 block h-0.5 w-12 bg-gold-400" />
              <h2 className="text-3xl text-white sm:text-4xl">
                Get a quote from Travel Guard
              </h2>
              <p className="measure mt-5 text-white/75">
                The link below opens Travel Guard&rsquo;s own site with our agency
                details already filled in, so your policy is associated with your
                booking. You buy and pay directly with them.
              </p>

              <div className="mt-9 flex flex-wrap gap-3.5">
                <Button href={travelGuardUrl} variant="secondary" size="lg">
                  <ShieldIcon className="size-5" />
                  Buy Travel Guard cover
                </Button>
                <Button href="/contact" variant="outline" dark size="lg">
                  Ask us a question
                </Button>
              </div>

              <p className="mt-8 text-sm text-white/55">
                Travel Guard is an independent insurer. {siteConfig.name} is not the
                insurer, does not underwrite or administer any policy, and cannot advise
                on which plan suits you. Please read the policy wording before
                purchasing.
              </p>
            </div>

            <aside className="lg:col-span-4 lg:col-start-9">
              <div className="rounded-xl border border-white/15 bg-navy-800 p-7">
                <ShieldIcon className="size-8 text-gold-400" />
                <h3 className="mt-5 text-xl text-white">Buy it early</h3>
                <p className="mt-3 text-sm text-white/70">
                  Cancellation cover generally starts from the date you buy the policy,
                  not the date you travel. Buying on the day you book gives you the
                  longest protected window.
                </p>
                <Link
                  href="/faq"
                  className="mt-6 inline-flex items-center gap-2 text-sm font-medium text-gold-300"
                >
                  Read the booking FAQ
                  <ArrowIcon aria-hidden="true" className="size-4" />
                </Link>
              </div>
            </aside>
          </div>
        </div>
      </section>

      <InquiryCta
        title="Questions about your booking?"
        intro="We cannot advise on insurance, but we are glad to help with anything about the tour itself."
      />
    </>
  );
}
