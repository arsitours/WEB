import type { Testimonial } from "./types";

/**
 * ⚠️  PLACEHOLDER COPY, CLIENT TO REPLACE
 *
 * Every entry below is written copy, not a real review. It is here so the page
 * can be designed and reviewed with realistic text in place.
 *
 * Before the site goes live, replace these with genuine quotes from travellers
 * and set `isPlaceholder: false` on each one. Any entry still marked
 * `isPlaceholder: true` is hidden automatically in production, so nothing
 * invented can be shown to the public by accident.
 */

export const testimonials: Testimonial[] = [
  {
    quote:
      "What I noticed most was how little we had to think about. Transfers were there, the hotels were where they said they'd be, and when my mother struggled with the walking in Petra someone had already worked out an alternative.",
    name: "Placeholder name",
    location: "Chicago, IL",
    tour: "Jordan & Jerusalem",
    isPlaceholder: true,
  },
  {
    quote:
      "We had travelled with a larger operator before and it felt like being processed. This was twelve of us, and by the third day it felt like travelling with family.",
    name: "Placeholder name",
    location: "Houston, TX",
    tour: "Morocco & Spain",
    isPlaceholder: true,
  },
  {
    quote:
      "The hotel in Makkah was genuinely a few minutes from the Haram, which made the whole trip different for us. Being able to go back and rest between prayers meant my father could manage the full ten days.",
    name: "Placeholder name",
    location: "Toronto, ON",
    tour: "Private Umrah",
    isPlaceholder: true,
  },
];

/**
 * Placeholder quotes are visible while running `npm run dev`, so the section can
 * be designed and reviewed, but are stripped from a production build. A fake
 * review can therefore never reach the public site, even if someone forgets to
 * swap the copy before deploying.
 *
 * When every entry is a placeholder, this returns an empty array in production
 * and the testimonials section removes itself from the page.
 */
export function getPublishableTestimonials(): Testimonial[] {
  if (process.env.NODE_ENV === "development") return testimonials;
  return testimonials.filter((t) => !t.isPlaceholder);
}
