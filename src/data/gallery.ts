import type { GalleryImage } from "./types";

/**
 * Photo gallery.
 *
 * CLIENT: to add a photo, drop the file into /public/gallery/ and add one entry
 * below. That is the whole process, the grid, the filters and the lightbox all
 * pick it up automatically.
 *
 *   {
 *     src: "/gallery/my-new-photo.webp", *     alt: "Short description of what is in the photo, for screen readers", *     destination: "Egypt", // becomes a filter button
 *     caption: "Optional caption", *     width: 1600, height: 1067, // the real pixel size of the file
 *   }
 *
 * `width` and `height` must match the file. They reserve the right amount of
 * space before the image loads, which stops the page jumping about.
 */

export const galleryImages: GalleryImage[] = [
  {
    src: "/images/destinations/jerusalem-dome-of-the-rock.webp",
    alt: "The Dome of the Rock in the Haram al-Sharif, Jerusalem",
    destination: "Jordan & Jerusalem",
    caption: "The Dome of the Rock, Jerusalem",
    width: 1920,
    height: 1280,
  },
  {
    src: "/images/destinations/jerusalem-old-city.webp",
    alt: "The Old City of Jerusalem seen from the Mount of Olives",
    destination: "Jordan & Jerusalem",
    caption: "The Old City from the Mount of Olives",
    width: 1000,
    height: 667,
  },
  {
    src: "/images/destinations/jordan-petra.webp",
    alt: "The Treasury at Petra framed by the walls of the Siq",
    destination: "Jordan & Jerusalem",
    caption: "The Treasury, seen from the Siq at Petra",
    width: 1871,
    height: 1051,
  },
  {
    src: "/images/destinations/morocco-spain-cordoba.webp",
    alt: "The striped arches of the Mezquita of Cordoba",
    destination: "Morocco & Spain",
    caption: "The Mezquita, Cordoba",
    width: 1000,
    height: 662,
  },
  {
    src: "/images/destinations/uzbekistan-samarkand.webp",
    alt: "The Bibi-Khanym Mosque in Samarkand",
    destination: "Uzbekistan",
    caption: "Bibi-Khanym Mosque, Samarkand",
    width: 1000,
    height: 750,
  },
  {
    src: "/images/destinations/turkey-hagia-sophia.webp",
    alt: "Hagia Sophia in Istanbul",
    destination: "Turkey",
    caption: "Hagia Sophia, Istanbul",
    width: 1000,
    height: 874,
  },
  {
    src: "/images/destinations/china-great-wall.webp",
    alt: "The Great Wall of China along a forested ridge",
    destination: "China",
    caption: "The Great Wall",
    width: 1000,
    height: 750,
  },
  {
    src: "/images/destinations/egypt-giza.webp",
    alt: "The pyramids of Giza",
    destination: "Egypt",
    caption: "The Giza plateau",
    width: 1000,
    height: 667,
  },
  {
    src: "/images/destinations/pakistan-faisal-mosque.webp",
    alt: "Faisal Mosque in Islamabad beneath the Margalla Hills",
    destination: "Pakistan",
    caption: "Faisal Mosque, Islamabad",
    width: 1000,
    height: 667,
  },
  {
    src: "/images/destinations/india-taj-mahal.webp",
    alt: "The Taj Mahal reflected in its watercourse",
    destination: "India",
    caption: "The Taj Mahal, Agra",
    width: 1000,
    height: 667,
  },
  {
    src: "/images/destinations/israel-haifa.webp",
    alt: "The bay at Haifa seen through flowering bougainvillea",
    destination: "Jordan & Jerusalem",
    caption: "The bay at Haifa",
    width: 1920,
    height: 1081,
  },
  {
    src: "/images/destinations/balkans-bosnia.webp",
    alt: "The old bridge at Mostar, Bosnia and Herzegovina",
    destination: "Balkans",
    caption: "Mostar, Bosnia and Herzegovina",
    width: 1000,
    height: 284,
  },
  {
    src: "/images/umrah/makkah.webp",
    alt: "The Kaaba in Masjid al-Haram, Makkah",
    destination: "Umrah",
    caption: "Masjid al-Haram, Makkah",
    width: 1000,
    height: 539,
  },
  {
    src: "/images/umrah/madinah-masjid-nabawi.webp",
    alt: "The green dome and minarets of Al-Masjid an-Nabawi in Madinah at sunset",
    destination: "Umrah",
    caption: "Al-Masjid an-Nabawi, Madinah",
    width: 2000,
    height: 1333,
  },
  {
    src: "/images/destinations/bali-ulun-danu.webp",
    alt: "Pura Ulun Danu Bratan temple on the lake at sunrise, Bali",
    destination: "Bali, Singapore & Malaysia",
    caption: "Lake Bratan at sunrise, Bali",
    width: 1800,
    height: 1200,
  },
  {
    src: "/images/destinations/denmark-norway-copenhagen.webp",
    alt: "The Nyhavn waterfront in Copenhagen at first light",
    destination: "Denmark & Norway",
    caption: "Nyhavn, Copenhagen",
    width: 1800,
    height: 1200,
  },
  {
    src: "/images/destinations/new-zealand-auckland.webp",
    alt: "The Auckland skyline across the harbour at sunset",
    destination: "New Zealand",
    caption: "Auckland across the harbour",
    width: 1800,
    height: 1200,
  },
];

/** Filter buttons, derived from the photos themselves. */
export function getGalleryDestinations(): string[] {
  return Array.from(new Set(galleryImages.map((i) => i.destination))).sort();
}
