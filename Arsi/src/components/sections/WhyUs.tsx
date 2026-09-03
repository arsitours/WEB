import { Reveal, StaggerGroup } from "@/components/motion/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";

/**
 * The seven reasons, as a designed numbered list separated by hairline gold
 * rules, not seven identical bordered cards.
 *
 * Each row stages in on a stagger, and on hover the number shifts to gold and
 * the row tints. Numbers are genuine here: this is a ranked list of reasons.
 */

const reasons = [
  {
    title: "Well-designed halal tours",
    body: "Itineraries built around how Muslim families actually travel, not a general-market tour with a halal label added afterwards.",
  },
  {
    title: "Comfortable 4★ and 5★ hotels",
    body: "Centrally located wherever possible, so your free time is spent in the city rather than travelling in and out of it.",
  },
  {
    title: "Halal meals throughout",
    body: "Every included meal, on every tour, without exception, arranged in advance rather than improvised on the day.",
  },
  {
    title: "Experienced and caring tour leaders",
    body: "With the group for the whole tour. They know the religious history of the sites and they know what the group needs day to day.",
  },
  {
    title: "Transfers and sightseeing included",
    body: "Airport transfers, entrance fees and touring are in the price. There are very few surprises left to pay for on the ground.",
  },
  {
    title: "24/7 support during your tour",
    body: "Someone to call at any hour, in your own language, for as long as you are travelling with us.",
  },
  {
    title: "Competitive pricing",
    body: "We keep groups small and prices honest. What is not included is stated plainly on every tour page.",
  },
];

export function WhyUs() {
  return (
    <section className="bg-cream-50 py-20 lg:py-28">
      <div className="container-page">
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-4">
            <Reveal>
              <SectionHeading
                title="Why travel with ARS I-Tours"
                intro="Twenty-five years in travel and hospitality, applied to the particular needs of Muslim travellers from North America."
              />
            </Reveal>
          </div>

          <StaggerGroup as="ul" stagger={0.08} className="lg:col-span-7 lg:col-start-6">
            {reasons.map((reason, i) => (
              <li
                key={reason.title}
                data-stagger-item
                className="group border-t border-navy-900/12 py-6 transition-colors duration-[280ms] first:border-t-0 first:pt-0"
              >
                <div className="flex gap-5">
                  <span
                    aria-hidden="true"
                    className="mt-1 w-7 shrink-0 font-display text-lg text-ink-400 transition-colors duration-[280ms] ease-[var(--ease-expo-out)] group-hover:text-gold-600"
                  >
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <div>
                    <h3 className="text-xl">{reason.title}</h3>
                    <p className="measure mt-2 text-sm text-ink-600 sm:text-base">
                      {reason.body}
                    </p>
                  </div>
                </div>
              </li>
            ))}
          </StaggerGroup>
        </div>
      </div>
    </section>
  );
}
