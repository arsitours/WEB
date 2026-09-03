import type { Testimonial } from "./types";

/**
 * Real reviews from the ARS I-Tours Google Business Profile.
 *
 * These are genuine traveller reviews supplied by the client, so they are all
 * marked `isPlaceholder: false` and publish to the live site.
 *
 * Several are shown truncated on Google itself (they end with an ellipsis).
 * They are reproduced here exactly as supplied, including that truncation, so
 * nothing is put into a reviewer's mouth that they did not write.
 *
 * CLIENT: to add another review, copy a block and fill it in. Only ever paste a
 * review someone actually left. If you are drafting example copy, set
 * `isPlaceholder: true` and it will be hidden from the published site.
 */

export const testimonials: Testimonial[] = [
  {
    quote:
      "We enjoyed our tour to Pakistan very much. The hotels were overall great and the food was delicious. Our tour Manager, Khalid Bhai did a marvelous job and tried his best to accommodate everyone. Our thanks to Khalid Bhai and Team for making …",
    name: "Anjum Hussain",
    location: "Google review",
    tour: "Pakistan",
    isPlaceholder: false,
  },
  {
    quote:
      "I call this tour 'A Passage to Pakistan'! Alhumdulillah! A wonderful two week tour organized by Shameem Saab of ARSI Tours! We experienced and enjoyed the colorful cities, the beautiful borders, spectacular scenic sites, ranges, …",
    name: "Mahpara Khan",
    location: "Google review",
    tour: "Pakistan",
    isPlaceholder: false,
  },
  {
    quote:
      "We used ARS Tours for our private family trip to Spain in August 2024. We had an exceptional time. Our driver and guide Malik was patient, knowledgeable and very helpful. ARS designed the tour based on our interests and what made the most logistical sense. We highly recommend them and would use them again!",
    name: "Sumyyah AliNiazee",
    location: "Google review",
    tour: "Private tour to Spain",
    isPlaceholder: false,
  },
  {
    quote:
      "Best organized custom made to your needs. The hotel accommodations to the guides of the tour are the best. You could never find anything better than ARS Tours.",
    name: "Farida Razvi",
    location: "Google review",
    tour: "Custom tour",
    isPlaceholder: false,
  },
  {
    quote:
      "If you are looking for reliable, fun and accommodating tour packages look no further! ARS I Tours have amazing deals for group packages. They are very accommodating to any personal requests and offer you an entire travel itinerary with …",
    name: "Saba",
    location: "Google review",
    tour: "Group tour",
    isPlaceholder: false,
  },
  {
    quote:
      "Excellent tours, we had a great time in Pakistan with our local tour guide Khalid. Very well organized. Hotel stay and travel within Pakistan was A+. Places we visited in Northern Pakistan are a must see.",
    name: "Masoodah Ahmed",
    location: "Google review",
    tour: "Pakistan",
    isPlaceholder: false,
  },
];

/**
 * Placeholder quotes are visible while running `npm run dev`, so a draft can be
 * designed and reviewed, but are stripped from a production build. A review
 * that nobody actually wrote can therefore never reach the public site.
 */
export function getPublishableTestimonials(): Testimonial[] {
  if (process.env.NODE_ENV === "development") return testimonials;
  return testimonials.filter((t) => !t.isPlaceholder);
}
