import Link from "next/link";
import { HotelIcon, PlaneIcon, ShipIcon } from "@/components/ui/Icons";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal, StaggerGroup } from "@/components/motion/Reveal";

const services = [
  {
    icon: HotelIcon,
    title: "Hotel bookings worldwide",
    body: "Anywhere you are going, whether or not you are travelling on one of our tours.",
  },
  {
    icon: ShipIcon,
    title: "Cruises all over the world",
    body: "Including Nile cruises, Mediterranean sailings and longer ocean itineraries.",
  },
  {
    icon: PlaneIcon,
    title: "International air tickets",
    body: "From any city in the US or Canada, quoted alongside your tour or on their own.",
  },
];

export function ServicesStrip() {
  return (
    <section className="bg-cream-100 py-20 lg:py-24">
      <div className="container-page">
        <Reveal className="flex flex-wrap items-end justify-between gap-6">
          <SectionHeading
            title="More than just tours"
            intro="We also arrange the parts of a trip that have nothing to do with a group departure. Ask us for a price, we are usually competitive."
            className="max-w-2xl"
          />
          <Link
            href="/services"
            className="link-wipe shrink-0 text-sm font-medium text-navy-900"
          >
            All services
          </Link>
        </Reveal>

        <StaggerGroup as="ul" className="mt-12 grid gap-x-8 gap-y-10 sm:grid-cols-3">
          {services.map((service) => {
            const Icon = service.icon;
            return (
              <li
                key={service.title}
                data-stagger-item
                className="group border-t border-navy-900/12 pt-6"
              >
                <Icon className="size-7 text-gold-600 transition-transform duration-[280ms] ease-[var(--ease-expo-out)] group-hover:-translate-y-1" />
                <h3 className="mt-4 text-lg">{service.title}</h3>
                <p className="mt-2 text-sm text-ink-600">{service.body}</p>
              </li>
            );
          })}
        </StaggerGroup>
      </div>
    </section>
  );
}
