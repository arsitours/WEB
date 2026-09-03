import Link from "next/link";
import { StaggerGroup } from "@/components/motion/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { UsersIcon, CompassIcon, ArrowIcon } from "@/components/ui/Icons";

/**
 * The single most common question a new inquirer asks, answered on the page
 * rather than in an email. Two panels, deliberately not identical cards.
 *
 * Hover lifts the panel, tints its border and background, and slides the arrow.
 * All transform and colour, nothing that shifts layout.
 */

const panels = [
  {
    href: "/group-tours",
    icon: UsersIcon,
    title: "Group tours",
    lead: "Fixed departure dates, ten to twenty travellers.",
    points: [
      "You travel with like-minded people on a set date",
      "An experienced tour leader is with the group throughout",
      "Everything is planned in advance, you simply arrive",
      "The most economical way to travel with us",
    ],
    cta: "How group tours work",
    tone: "green" as const,
  },
  {
    href: "/private-tours",
    icon: CompassIcon,
    title: "Private tours",
    lead: "Any time of year, any number of people.",
    points: [
      "Designed for couples, families or groups of friends",
      "You choose the dates and we build the itinerary around you",
      "The pace is yours, slow down where you want to",
      "Available for almost every destination we operate",
    ],
    cta: "Plan a private tour",
    tone: "navy" as const,
  },
];

export function GroupVsPrivate() {
  return (
    <section className="bg-cream-100 py-20 lg:py-28">
      <div className="container-page">
        <SectionHeading
          title="Two ways to travel with us"
          intro="Every destination we operate runs one of two ways, and the difference matters more than most people expect when they first inquire."
          className="max-w-2xl"
        />

        <StaggerGroup className="mt-12 grid gap-6 lg:mt-16 lg:grid-cols-2 lg:gap-8">
          {panels.map((panel) => {
            const Icon = panel.icon;
            return (
              <article key={panel.href} data-stagger-item>
                <Link
                  href={panel.href}
                  className="group flex h-full flex-col rounded-xl border border-transparent bg-white p-7 shadow-[var(--shadow-card)] transition-[transform,box-shadow,border-color,background-color] duration-[400ms] ease-[var(--ease-expo-out)] hover:-translate-y-1.5 hover:border-gold-500/40 hover:bg-cream-50 hover:shadow-[var(--shadow-lift)] sm:p-9"
                >
                  <Icon
                    className={
                      panel.tone === "green"
                        ? "size-8 text-green-700 transition-colors duration-[280ms]"
                        : "size-8 text-navy-700 transition-colors duration-[280ms]"
                    }
                  />
                  <h3 className="mt-5 text-2xl">{panel.title}</h3>
                  <p className="mt-2 text-base font-medium text-gold-700">
                    {panel.lead}
                  </p>

                  <ul className="mt-6 flex-1 space-y-3 border-t border-navy-900/10 pt-6">
                    {panel.points.map((point) => (
                      <li key={point} className="flex gap-3.5 text-sm text-ink-600">
                        <span
                          aria-hidden="true"
                          className="mt-2.5 block h-px w-4 shrink-0 bg-gold-500"
                        />
                        <span>{point}</span>
                      </li>
                    ))}
                  </ul>

                  <span className="mt-7 inline-flex items-center gap-2.5 text-sm font-medium text-navy-900">
                    <span className="bg-[linear-gradient(currentColor,currentColor)] bg-[length:100%_1px] bg-left-bottom bg-no-repeat pb-1 transition-[background-size] duration-[280ms] ease-[var(--ease-expo-out)] group-hover:bg-[length:0%_1px]">
                      {panel.cta}
                    </span>
                    <ArrowIcon
                      aria-hidden="true"
                      className="size-4 shrink-0 text-gold-600 transition-transform duration-[280ms] ease-[var(--ease-expo-out)] group-hover:translate-x-1.5"
                    />
                  </span>
                </Link>
              </article>
            );
          })}
        </StaggerGroup>
      </div>
    </section>
  );
}
