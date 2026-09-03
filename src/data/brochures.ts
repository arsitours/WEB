import type { Brochure } from "./types";

/**
 * Downloadable tour guides.
 *
 * CLIENT: to publish a brochure, drop the PDF into /public/guides/ using the
 * exact `file` name below and change `available` to true. Nothing else needs
 * to change, the download button turns on by itself, on this page and on the
 * matching tour page.
 *
 * Cover thumbnails live in /public/guides/covers/.
 */

export const brochures: Brochure[] = [
  {
    slug: "morocco-spain-2026",
    title: "Morocco, Andalusia & Madrid 2026",
    file: "/guides/ars-itours-morocco-spain-2026.pdf",
    cover: "/guides/covers/morocco-spain-2026.jpg",
    fileSize: "1.4 MB",
    pageCount: 2,
    available: false,
    description:
      "The full 10-day itinerary, hotel list, pricing and travel dates for the October 2026 departure.",
  },
  {
    slug: "egypt-2026",
    title: "Egypt Discovery Tour with Nile Cruise 2026",
    file: "/guides/ars-itours-egypt-2026.pdf",
    cover: "/guides/covers/egypt-2026.jpg",
    fileSize: "1.8 MB",
    pageCount: 4,
    available: false,
    description:
      "Day-by-day itinerary for the 9-day November 2026 departure, including the three-night Nile cruise.",
  },
  {
    slug: "jordan-jerusalem-2026",
    title: "Jordan & Jerusalem 2026",
    file: "/guides/ars-itours-jordan-jerusalem-2026.pdf",
    available: false,
    description:
      "Al-Aqsa, the maqamat of the Companions in Jordan, and Petra, the complete tour guide.",
  },
  {
    slug: "uzbekistan-2026",
    title: "Uzbekistan 2026",
    file: "/guides/ars-itours-uzbekistan-2026.pdf",
    available: false,
    description:
      "Tashkent, Samarkand and Bukhara, with the full itinerary and what is included.",
  },
  {
    slug: "private-umrah",
    title: "Private Umrah Package",
    file: "/guides/ars-itours-private-umrah.pdf",
    available: false,
    description:
      "Everything covered in the complete private Umrah package, from arrival to departure.",
  },
];

export function getBrochureBySlug(slug: string): Brochure | undefined {
  return brochures.find((b) => b.slug === slug);
}
