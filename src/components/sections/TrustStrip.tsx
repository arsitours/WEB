import { Counter, StaggerGroup } from "@/components/motion/Reveal";

/**
 * A single quiet band of credentials on navy, deliberately not four bordered
 * cards. The numeric figures count up once when the strip comes into view.
 */

const facts = [
  { count: 25, suffix: "+", label: "years in travel and hospitality" },
  { text: "10 to 20", label: "guests on a group departure" },
  { count: 100, suffix: "%", label: "halal meals, throughout" },
  { text: "4★ & 5★", label: "hotels, centrally located" },
  { text: "24/7", label: "support while you are on tour" },
];

export function TrustStrip() {
  return (
    <section
      className="bg-navy-900 py-10 text-white lg:py-12"
      aria-label="Why travellers trust us"
    >
      <div className="container-page">
        <StaggerGroup
          as="ul"
          stagger={0.08}
          y={24}
          className="grid grid-cols-2 gap-x-6 gap-y-8 sm:grid-cols-3 lg:flex lg:items-start lg:justify-between lg:gap-8"
        >
          {facts.map((fact) => (
            <li key={fact.label} data-stagger-item className="lg:flex-1">
              <p className="font-display text-3xl leading-none text-gold-400">
                {"count" in fact && fact.count !== undefined ? (
                  <Counter to={fact.count} suffix={fact.suffix ?? ""} />
                ) : (
                  fact.text
                )}
              </p>
              <p className="mt-2.5 text-sm leading-snug text-white/70">{fact.label}</p>
            </li>
          ))}
        </StaggerGroup>
      </div>
    </section>
  );
}
