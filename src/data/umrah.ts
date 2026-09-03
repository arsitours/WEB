/**
 * Content for the Private Umrah package page.
 *
 * This page is deliberately quieter than the rest of the site. Please keep the
 * language plain and free of urgency, no countdowns, no "book before it's
 * gone", no promotional exaggeration.
 */

export const umrah = {
  title: "Complete Private Umrah Package",
  availability: "Any time of the year, for any number of persons",
  lead: "From your arrival to your departure, we take care of everything.",
  intro: [
    "A private Umrah, arranged around your family rather than a fixed group departure. You choose the dates and the length of stay; we handle every arrangement on the ground from the moment you land until the moment you fly home.",
    "We have made these arrangements many times, and the value of that shows in the details, how far the hotel really is from the Haram, whether a transfer will actually be waiting, and who to call at two in the morning when something needs sorting out.",
  ],
  intention: "Our intention is to share our experience and knowledge with others.",
  includes: [
    {
      title: "All airport and train station transfers",
      detail: "In private vehicles, for your group only.",
    },
    {
      title: "The best possible hotels, very close to the Haramain",
      detail: "A two to five minute walk in both Makkah and Madinah.",
    },
    {
      title: "Religious and historical tours",
      detail: "In both Makkah and Madinah, with knowledgeable local guides.",
    },
    {
      title: "An optional guide to perform Umrah",
      detail: "For those who would like to be accompanied through the rites.",
    },
    {
      title: "Meal options to suit you",
      detail: "Breakfast only, or full board.",
    },
    {
      title: "24/7 assistance and support",
      detail: "Throughout your stay, for as long as you are there.",
    },
  ],
  whyUs: [
    "Reliability you can count on",
    "Best value for your money",
    "Professional, honest and dedicated service",
    "Tailor-made itineraries, arranged as you need them",
    "Comfort, convenience and peace of mind",
  ],
  cities: [
    {
      name: "Makkah",
      distance: "2 to 5 minutes' walk to the Haram",
      image: {
        src: "/images/umrah/makkah.webp",
        alt: "The Kaaba in Masjid al-Haram, Makkah",
      },
      description:
        "Hotels chosen so that you can return to your room between prayers without it costing you the day. For older travellers and families with young children, that distance matters more than anything else in the booking.",
    },
    {
      name: "Madinah",
      distance: "2 to 5 minutes' walk to the Haram",
      image: {
        src: "/images/umrah/madinah-masjid-nabawi.webp",
        alt: "Al-Masjid an-Nabawi in Madinah",
      },
      description:
        "The same standard applies in Madinah. We also arrange visits to the historical sites around the city, Quba, Uhud and the Qiblatain mosque, with guides who can explain what you are looking at.",
    },
  ],
  flights:
    "We provide international air tickets too, if you need them. Tell us your departure city and we will quote flights alongside the ground arrangements.",
  closing: "Let us handle the details, so you can focus on your Ibadah.",
} as const;
