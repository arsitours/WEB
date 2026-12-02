/**
 * Shared content types.
 *
 * These are deliberately plain and serialisable so the data files under
 * /src/data can later be replaced by a CMS without touching any component.
 */

export type TourType = "group" | "private" | "both";

export type Region =
  "Middle East" | "Europe" | "Asia" | "Africa" | "Central Asia" | "Oceania";

export interface ImageRef {
  src: string;
  alt: string;
}

export interface ItineraryDay {
  /** 1-based day number as printed in the brochure. */
  day: number;
  /** Calendar date label, e.g. "02 Nov". Omit for tours that run any time. */
  date?: string;
  title: string;
  description: string;
  /** e.g. "Breakfast, Lunch & Dinner" */
  meals?: string;
  /** e.g. "Cairo" or "Nile Cruise" */
  overnight?: string;
}

export interface TourPricing {
  /** Per person sharing a double/twin room, in USD. */
  perPersonUSD?: number;
  /** Supplement for sole occupancy of a room, in USD. */
  singleSupplementUSD?: number;
  /** Shown when no price is published yet. */
  note?: string;
}

export interface Tour {
  slug: string;
  name: string;
  /** Short label for cards and nav where the full name is too long. */
  shortName?: string;
  region: Region;
  type: TourType;

  /** Human-readable dates, e.g. "18 to 28 Oct 2026" or "Any time of year". */
  dateLabel: string;
  /** ISO start date, for sorting and filtering by month. Omit for any-time tours. */
  startDate?: string;
  endDate?: string;

  /** e.g. "10 days / 9 nights". Omit where the length is not fixed. */
  duration?: string;
  groupSize?: string;

  /** One line, used on cards and in meta descriptions. */
  summary: string;
  /** Two or three paragraphs of narrative for the tour page. */
  overview: string[];

  heroImage: ImageRef;
  /**
   * True while `heroImage` is still one of the generated navy placeholders.
   * Tours carrying this flag are pushed to the end of the homepage rail so the
   * page does not open on a row of "photograph needed" cards. Drop a real photo
   * in and delete this line, and the tour returns to plain departure order.
   */
  heroImageIsPlaceholder?: boolean;
  /** Cities and sites visited, shown as an image mosaic / list. */
  highlights: string[];

  itinerary: ItineraryDay[];
  /**
   * True when the itinerary above is illustrative rather than confirmed.
   * The tour page renders a visible notice when this is set.
   */
  itineraryIsPlaceholder: boolean;

  included: string[];
  notIncluded: string[];
  pricing: TourPricing;

  /** Matches a `slug` in brochures.ts. */
  brochureSlug?: string;
  /** Surfaced on the homepage rail. */
  featured?: boolean;
  /** Hotels or cruise used, where published. */
  hotels?: string[];
}

export interface GalleryImage {
  src: string;
  alt: string;
  destination: string;
  caption?: string;
  width: number;
  height: number;
}

export interface Brochure {
  slug: string;
  title: string;
  /** Path under /public/guides/. */
  file: string;
  cover?: string;
  /** Human-readable, e.g. "2.1 MB". */
  fileSize?: string;
  pageCount?: number;
  /** File format shown to visitors. Defaults to "PDF" when omitted. */
  format?: "PDF" | "JPG" | "PNG";
  /** False when the client has not yet supplied the PDF. */
  available: boolean;
  description: string;
}

export interface Faq {
  question: string;
  answer: string;
}

export interface FaqGroup {
  id: string;
  title: string;
  items: Faq[];
}

export interface Testimonial {
  quote: string;
  name: string;
  location: string;
  tour: string;
  /** Placeholder copy must never be presented as a real review. */
  isPlaceholder: boolean;
}
