import { SectionHeading } from "@/components/ui/SectionHeading";
import { getPublishableTestimonials } from "@/data/testimonials";
import { Reveal, StaggerGroup } from "@/components/motion/Reveal";

/**
 * Traveller quotes, treated as quotations rather than as cards.
 *
 * If there is nothing approved to show, the section removes itself entirely, * an empty testimonials block is worse than none at all.
 */
export function Testimonials() {
  const quotes = getPublishableTestimonials();
  if (quotes.length === 0) return null;

  const hasPlaceholder = quotes.some((q) => q.isPlaceholder);

  return (
    <section className="bg-cream-50 py-20 lg:py-28">
      <div className="container-page">
        <Reveal>
          <SectionHeading title="What travellers tell us" className="max-w-2xl" />
        </Reveal>

        {hasPlaceholder && (
          <p className="mt-6 rounded-md border border-gold-500/40 bg-gold-100 px-4 py-3 text-sm text-gold-700">
            Placeholder copy, shown only while developing. These are not real reviews
            and are removed automatically from the published site.
          </p>
        )}

        <StaggerGroup as="ul" className="mt-12 grid gap-x-8 gap-y-12 lg:grid-cols-3">
          {quotes.map((quote) => (
            <li key={quote.quote} data-stagger-item>
              <figure className="flex h-full flex-col">
                <span
                  aria-hidden="true"
                  className="font-display text-5xl leading-none text-gold-400"
                >
                  &ldquo;
                </span>
                <blockquote className="mt-3 flex-1">
                  <p className="font-display text-xl leading-snug text-navy-900">
                    {quote.quote}
                  </p>
                </blockquote>
                <figcaption className="mt-6 border-t border-navy-900/12 pt-4 text-sm">
                  <span className="block font-medium text-navy-900">
                    {quote.name}, {quote.location}
                  </span>
                  <span className="mt-0.5 block text-ink-500">
                    Travelled on {quote.tour}
                  </span>
                </figcaption>
              </figure>
            </li>
          ))}
        </StaggerGroup>
      </div>
    </section>
  );
}
