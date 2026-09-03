import type { Metadata } from "next";
import Link from "next/link";
import { PageHero } from "@/components/sections/PageHero";
import { buildMetadata } from "@/lib/seo";
import { siteConfig } from "@/data/siteConfig";
import { standardConditions } from "@/data/tours";

export const metadata: Metadata = buildMetadata({
  title: "Terms & Conditions",
  description:
    "Booking terms for ARS I-Tours: deposits and payments, passport and visa requirements, minimum group sizes, changes to itineraries, and cancellation.",
  path: "/terms-conditions",
});

/**
 * NOTE FOR THE CLIENT
 * These terms describe how the tours are actually sold, but they are a starting
 * point and not legal advice. Please have your attorney review and complete
 * them, in particular the cancellation and refund schedule, which needs your
 * real figures, before the site goes live.
 */
export default function TermsPage() {
  return (
    <>
      <PageHero
        title="Terms & conditions"
        breadcrumbs={[{ label: "Home", href: "/" }, { label: "Terms & Conditions" }]}
      />

      <section className="bg-cream-50 py-16 lg:py-24">
        <div className="container-page">
          <div className="measure space-y-8 text-ink-600">
            <p className="text-sm text-ink-500">Last updated: 1 September 2026</p>

            <p>
              These terms apply to tours and travel arrangements booked with{" "}
              {siteConfig.legalName}. Please read them before you book. Specific
              conditions for an individual departure are set out on that tour&rsquo;s
              own page and, where applicable, in its brochure.
            </p>

            <Prose title="Booking and confirmation">
              <p>
                A booking is made when you send us your details and we confirm in
                writing that we are holding your place. A deposit is required to secure
                a place on a group departure; the balance falls due before travel. The
                amounts and dates are confirmed in writing at the time of booking.
              </p>
            </Prose>

            <Prose title="Prices">
              <p>
                Prices are quoted in US dollars, per person, based on two people sharing
                a double or twin room, unless stated otherwise. A single supplement
                applies if you would like a room to yourself.
              </p>
              <p>
                International airfare is not included in tour prices unless explicitly
                stated. We are glad to arrange flights, which are quoted and invoiced
                separately.
              </p>
            </Prose>

            <Prose title="Standing conditions on every tour">
              <ul className="space-y-3">
                {standardConditions.map((condition) => (
                  <li key={condition} className="flex gap-3.5">
                    <span
                      aria-hidden="true"
                      className="mt-3 block h-px w-5 shrink-0 bg-gold-500"
                    />
                    <span>{condition}</span>
                  </li>
                ))}
              </ul>
            </Prose>

            <Prose title="Passports, visas and entry requirements">
              <p>
                It is your responsibility to hold a valid passport and any visas
                required for the countries on your itinerary. We will tell you what is
                needed for your nationality and provide supporting documents, but we
                cannot apply on your behalf and we are not liable if entry is refused.
              </p>
            </Prose>

            <Prose title="Changes to the programme">
              <p>
                Occasionally an itinerary must be adjusted for operational, weather,
                political or safety reasons. Where that happens we will substitute
                arrangements of comparable value and tell you why. Your safety takes
                precedence over the published itinerary in every case.
              </p>
              <p>
                Hotels and cruise vessels are subject to availability and may be
                replaced by properties of the same category.
              </p>
            </Prose>

            <Prose title="Minimum numbers">
              <p>
                Tour prices are based on a minimum of ten adults travelling. If a
                departure falls below that number we will discuss the options with you:
                a surcharge, a transfer to another date, or a full refund of what you
                have paid us.
              </p>
            </Prose>

            <Prose title="Cancellation by you">
              <p className="rounded-md border border-gold-500/45 bg-gold-100 px-4 py-3 text-sm text-gold-700">
                Client to supply: the cancellation and refund schedule, showing what is
                refundable at each stage before departure. This section must be
                completed before the site goes live.
              </p>
            </Prose>

            <Prose title="Travel insurance">
              <p>
                We strongly recommend that you arrange comprehensive travel insurance at
                the time you book, covering cancellation, medical expenses and
                repatriation. We do not sell insurance.
              </p>
            </Prose>

            <Prose title="Our liability">
              <p>
                We act as an agent in arranging hotels, transport, guides and other
                services. We select our suppliers carefully, but we are not liable for
                loss, injury or delay caused by circumstances outside our reasonable
                control, including weather, industrial action, airline schedule changes
                and civil disruption.
              </p>
            </Prose>

            <Prose title="Getting in touch">
              <p>
                Questions about any of this? Please{" "}
                <Link href="/contact" className="link-wipe text-navy-900">
                  contact us
                </Link>{" "}
                before you book, we would much rather answer them now.
              </p>
            </Prose>
          </div>
        </div>
      </section>
    </>
  );
}

function Prose({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <section>
      <h2 className="text-2xl">{title}</h2>
      <div className="mt-3 space-y-3">{children}</div>
    </section>
  );
}
