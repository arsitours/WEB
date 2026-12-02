import Link from "next/link";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { DownloadIcon } from "@/components/ui/Icons";
import { brochures } from "@/data/brochures";
import { Reveal, StaggerGroup } from "@/components/motion/Reveal";

/**
 * Links through to the brochures page rather than downloading inline, the
 * files themselves are handled there, where availability is made explicit.
 */
export function BrochureStrip() {
  return (
    <section className="bg-cream-50 py-20 lg:py-24">
      <div className="container-page">
        <Reveal className="flex flex-wrap items-end justify-between gap-6">
          <SectionHeading
            title="Download the brochures"
            intro="Full itineraries, hotel lists and pricing, as printable PDF brochures. Guides for other tours are available on request by text or email."
            className="max-w-2xl"
          />
          <Link
            href="/brochures"
            className="link-wipe shrink-0 text-sm font-medium text-navy-900"
          >
            All brochures
          </Link>
        </Reveal>

        <StaggerGroup
          as="ul"
          stagger={0.07}
          className="mt-10 divide-y divide-navy-900/12 border-y border-navy-900/12"
        >
          {brochures.map((brochure) => (
            <li key={brochure.slug} data-stagger-item>
              <Link
                href="/brochures"
                className="group flex items-center gap-4 py-5 transition-colors hover:bg-white/60"
              >
                <DownloadIcon className="size-5 shrink-0 text-gold-600 transition-transform duration-[280ms] ease-[var(--ease-expo-out)] group-hover:translate-y-0.5" />
                <span className="flex-1">
                  <span className="block font-display text-lg text-navy-900">
                    {brochure.title}
                  </span>
                  <span className="mt-0.5 block text-sm text-ink-500">
                    {brochure.available
                      ? `${brochure.format ?? "PDF"}${brochure.pageCount ? `, ${brochure.pageCount} pages` : ""}${
                          brochure.fileSize ? `, ${brochure.fileSize}` : ""
                        }`
                      : "Available on request"}
                  </span>
                </span>
              </Link>
            </li>
          ))}
        </StaggerGroup>
      </div>
    </section>
  );
}
