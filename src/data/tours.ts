import type { Tour } from "./types";

/**
 * Every tour on the site.
 *
 * CLIENT: to change a date or a price, edit the entry below and save, the
 * homepage, the tours index, the tour page, the sitemap and the search-engine
 * data all update from here. To add a tour, copy an existing entry, change the
 * `slug` (this becomes the web address) and drop a photo into
 * /public/images/destinations/.
 *
 * Where an itinerary has not been confirmed by the client it is marked with
 * `itineraryIsPlaceholder: true` and the page shows a visible notice, so an
 * unconfirmed day-by-day plan can never ship silently as fact.
 */

/** Conditions that apply to every departure. Rendered on each tour page. */
export const standardConditions = [
  "Your passport must be valid for at least 6 months beyond the return date.",
  "Prices are based on a minimum of 10 adults travelling. Below that number a surcharge may apply.",
  "Airfares rise until tickets are issued, so early booking is strongly advised.",
  "The programme may be adjusted where necessary for operational or safety reasons.",
] as const;

/** How to secure a place. Rendered on each tour page. */
export const registrationSteps = [
  "Send us your full name as printed in your passport, your email address and your cell number.",
  "Send a copy of your passport photo page by email, text message or WhatsApp.",
  "We confirm availability, hold your place and send payment details.",
] as const;

export const tours: Tour[] = [
  /* ---------------------------------------------------------------- */
  /* 1. New Zealand                                                     */
  /* ---------------------------------------------------------------- */
  {
    slug: "new-zealand",
    name: "New Zealand, North & South Island",
    shortName: "New Zealand",
    region: "Oceania",
    type: "group",
    dateLabel: "30 Mar, 12 Apr 2026",
    startDate: "2026-03-30",
    endDate: "2026-04-12",
    duration: "14 days",
    groupSize: "10 to 20 guests",
    summary:
      "Both islands at an unhurried pace, fiords, glacier country, geothermal valleys and the mosques of Auckland and Christchurch.",
    overview: [
      "New Zealand rewards travellers who slow down, and this itinerary is built that way. Fourteen days across both islands gives us time to stand still in places most tours pass through: the fiords of the south-west, the geothermal valleys of the central north, and the long empty coast roads in between.",
      "New Zealand's Muslim community is small but deeply rooted, and we build our days around it. We pray at the Al Masjid Al Jamie in Auckland and at Masjid An-Nur in Christchurch, and our guides plan each drive so prayer times fall where there is somewhere proper to stop.",
      "Halal food is straightforward in the main cities and we have arrangements in the smaller towns too, so no one is ever left with a plate of chips at the end of a long day.",
    ],
    heroImage: {
      src: "/images/destinations/new-zealand-auckland.webp",
      alt: "The Auckland skyline across the harbour at sunset",
    },
    highlights: [
      "Auckland",
      "Rotorua geothermal valley",
      "Waitomo",
      "Wellington",
      "Christchurch",
      "Lake Tekapo",
      "Queenstown",
      "Milford Sound",
    ],
    itineraryIsPlaceholder: true,
    itinerary: [
      {
        day: 1,
        title: "Depart North America",
        description: "Overnight flight to Auckland.",
      },
      {
        day: 2,
        title: "Arrive Auckland",
        description:
          "Met at the airport and transferred to the hotel. The rest of the day is left free to rest and adjust after the long flight.",
        overnight: "Auckland",
      },
      {
        day: 3,
        title: "Auckland",
        description:
          "A full day across the city, the harbour, the Domain and the Auckland War Memorial Museum, with Jumu'ah or Zuhr at the Al Masjid Al Jamie.",
        meals: "Breakfast & dinner",
        overnight: "Auckland",
      },
      {
        day: 4,
        title: "Auckland, Waitomo, Rotorua",
        description:
          "South to the Waitomo glow-worm caves, then on to Rotorua for the evening.",
        meals: "Breakfast & dinner",
        overnight: "Rotorua",
      },
      {
        day: 5,
        title: "Rotorua",
        description:
          "The geothermal valley, geysers, silica terraces and boiling mud pools, and a Māori cultural visit in the afternoon.",
        meals: "Breakfast & dinner",
        overnight: "Rotorua",
      },
      {
        day: 6,
        title: "Rotorua, Wellington",
        description: "A long, beautiful drive down the island's spine to the capital.",
        meals: "Breakfast & dinner",
        overnight: "Wellington",
      },
      {
        day: 7,
        title: "Wellington, fly to Christchurch",
        description:
          "Te Papa museum in the morning, then the short flight south to the South Island.",
        meals: "Breakfast & dinner",
        overnight: "Christchurch",
      },
      {
        day: 8,
        title: "Christchurch",
        description:
          "The rebuilt city centre and the Botanic Gardens, and time at Masjid An-Nur.",
        meals: "Breakfast & dinner",
        overnight: "Christchurch",
      },
      {
        day: 9,
        title: "Christchurch, Lake Tekapo, Queenstown",
        description:
          "Across the Canterbury plains to the turquoise water of Lake Tekapo, then into the mountains.",
        meals: "Breakfast & dinner",
        overnight: "Queenstown",
      },
      {
        day: 10,
        title: "Milford Sound",
        description:
          "A full day into Fiordland for the cruise through Milford Sound beneath Mitre Peak.",
        meals: "Breakfast, lunch & dinner",
        overnight: "Queenstown",
      },
      {
        day: 11,
        title: "Queenstown",
        description:
          "A free day. The gondola, the lake and the old gold-mining settlement at Arrowtown are all within easy reach.",
        meals: "Breakfast",
        overnight: "Queenstown",
      },
      {
        day: 12,
        title: "Queenstown, Mount Cook",
        description: "Glacier country, with time at the Tasman Glacier lookout.",
        meals: "Breakfast & dinner",
        overnight: "Lake Tekapo",
      },
      {
        day: 13,
        title: "Return to Christchurch",
        description:
          "The drive back north, with time for gifts before the final night.",
        meals: "Breakfast & dinner",
        overnight: "Christchurch",
      },
      {
        day: 14,
        title: "Departure",
        description: "Transfer to Christchurch airport for the flight home.",
        meals: "Breakfast",
      },
    ],
    included: [
      "All airport transfers and touring in private air-conditioned vehicles",
      "13 nights in 4★ hotels, double or twin sharing",
      "Daily breakfast and dinner",
      "Internal flight Wellington, Christchurch",
      "Milford Sound cruise",
      "All entrance fees listed in the itinerary",
      "Experienced English-speaking tour leader throughout",
    ],
    notIncluded: [
      "International airfare, we are glad to arrange this separately",
      "Lunches except where stated",
      "Travel insurance",
      "Personal expenses",
      "Tips for the guide and driver",
    ],
    pricing: {
      note: "Pricing for this departure is confirmed on request. Please contact us for the current per-person rate.",
    },
    featured: true,
  } /* ---------------------------------------------------------------- */,
  /* 2. Denmark & Norway                                                */
  /* ---------------------------------------------------------------- */
  {
    slug: "denmark-norway",
    name: "Denmark & Norway",
    region: "Europe",
    type: "group",
    dateLabel: "31 May, 10 Jun 2026",
    startDate: "2026-05-31",
    endDate: "2026-06-10",
    duration: "11 days",
    groupSize: "10 to 20 guests",
    summary:
      "Copenhagen and the Norwegian fjords in the long northern daylight, at a pace that leaves room to look.",
    overview: [
      "Scandinavia in early June gets close to twenty hours of daylight, which changes how a tour can be planned. Days stretch, the light stays soft late into the evening, and there is time to sit by the water after dinner rather than rushing back to a hotel in the dark.",
      "We begin in Copenhagen and work north and west into Norway, Oslo, the Flåm railway, and the fjord country around Bergen. The scenery does the heavy lifting here, so the itinerary is deliberately light on museums and heavy on time outdoors.",
      "Both countries have established Muslim communities and good halal options in the cities. Prayer facilities in the smaller fjord towns are limited, so our tour leader plans stops around the day's prayers.",
    ],
    heroImage: {
      src: "/images/destinations/denmark-norway-copenhagen.webp",
      alt: "The Nyhavn waterfront in Copenhagen at first light",
    },
    highlights: [
      "Copenhagen",
      "Oslo",
      "Flåm Railway",
      "Sognefjord",
      "Bergen",
      "Hardangerfjord",
    ],
    itineraryIsPlaceholder: true,
    itinerary: [
      {
        day: 1,
        title: "Depart North America",
        description: "Overnight flight to Copenhagen.",
      },
      {
        day: 2,
        title: "Arrive Copenhagen",
        description: "Airport transfer and check-in, with the evening free.",
        overnight: "Copenhagen",
      },
      {
        day: 3,
        title: "Copenhagen",
        description:
          "Nyhavn, Amalienborg and the Danish royal quarter, with a canal cruise in the afternoon.",
        meals: "Breakfast & dinner",
        overnight: "Copenhagen",
      },
      {
        day: 4,
        title: "Copenhagen, Oslo",
        description: "North to the Norwegian capital.",
        meals: "Breakfast & dinner",
        overnight: "Oslo",
      },
      {
        day: 5,
        title: "Oslo",
        description:
          "The Viking Ship Museum, Vigeland sculpture park and the Holmenkollen ridge above the city.",
        meals: "Breakfast & dinner",
        overnight: "Oslo",
      },
      {
        day: 6,
        title: "Oslo, Flåm",
        description:
          "The Bergen railway across the Hardangervidda plateau, then the descent on the Flåm line.",
        meals: "Breakfast & dinner",
        overnight: "Flåm",
      },
      {
        day: 7,
        title: "Sognefjord, Bergen",
        description: "A fjord cruise on the Nærøyfjord before continuing to Bergen.",
        meals: "Breakfast & dinner",
        overnight: "Bergen",
      },
      {
        day: 8,
        title: "Bergen",
        description:
          "The Bryggen wharf, the fish market and the funicular up Mount Fløyen.",
        meals: "Breakfast & dinner",
        overnight: "Bergen",
      },
      {
        day: 9,
        title: "Hardangerfjord",
        description:
          "A full day in the orchards and waterfalls of the Hardanger region.",
        meals: "Breakfast & dinner",
        overnight: "Bergen",
      },
      {
        day: 10,
        title: "Bergen, Copenhagen",
        description: "Return flight to Copenhagen and a final evening.",
        meals: "Breakfast & dinner",
        overnight: "Copenhagen",
      },
      {
        day: 11,
        title: "Departure",
        description: "Transfer to the airport.",
        meals: "Breakfast",
      },
    ],
    included: [
      "All airport transfers and touring in private air-conditioned vehicles",
      "9 nights in 4★ hotels, double or twin sharing",
      "Daily breakfast and dinner",
      "Bergen Railway and Flåm Railway tickets",
      "Nærøyfjord cruise",
      "All entrance fees listed in the itinerary",
      "Experienced English-speaking tour leader throughout",
    ],
    notIncluded: [
      "International airfare, we are glad to arrange this separately",
      "Lunches",
      "Travel insurance",
      "Personal expenses",
      "Tips for the guide and driver",
    ],
    pricing: {
      note: "Pricing for this departure is confirmed on request. Please contact us for the current per-person rate.",
    },
    featured: true,
  } /* ---------------------------------------------------------------- */,
  /* 3. Bali, Singapore & Malaysia                                      */
  /* ---------------------------------------------------------------- */
  {
    slug: "bali-singapore-malaysia",
    name: "Bali, Singapore & Malaysia",
    region: "Asia",
    type: "group",
    dateLabel: "30 Jul, 12 Aug 2026",
    startDate: "2026-07-30",
    endDate: "2026-08-12",
    duration: "14 days",
    groupSize: "10 to 20 guests",
    summary:
      "Three very different corners of South-East Asia, and some of the easiest halal travel anywhere in the world.",
    overview: [
      "This is one of the most comfortable regions in the world for Muslim travellers. In Malaysia halal is the default rather than the exception, Singapore's Muslim quarter around Kampong Glam is well established, and Bali has a long-standing Muslim community with good halal provision in the main areas.",
      "The itinerary moves from the skyline and street food of Kuala Lumpur, through the colonial trading history of Melaka and the order of Singapore, and ends with a week at a slower pace in Bali.",
      "Because so much is easy here, we build in genuine free time, this is a tour where families can rest as well as sightsee.",
    ],
    heroImage: {
      src: "/images/destinations/bali-ulun-danu.webp",
      alt: "Pura Ulun Danu Bratan temple on the lake at sunrise, Bali",
    },
    highlights: [
      "Kuala Lumpur",
      "Putrajaya Pink Mosque",
      "Batu Caves",
      "Melaka",
      "Singapore",
      "Kampong Glam",
      "Ubud",
      "Bali",
    ],
    itineraryIsPlaceholder: true,
    itinerary: [
      {
        day: 1,
        title: "Depart North America",
        description: "Overnight flight to Kuala Lumpur.",
      },
      {
        day: 2,
        title: "In transit",
        description: "Arrive late; transfer and rest.",
        overnight: "Kuala Lumpur",
      },
      {
        day: 3,
        title: "Kuala Lumpur",
        description:
          "The Petronas Towers, Merdeka Square and the National Mosque, with time at the Islamic Arts Museum.",
        meals: "Breakfast & dinner",
        overnight: "Kuala Lumpur",
      },
      {
        day: 4,
        title: "Putrajaya & Batu Caves",
        description:
          "The Putra Mosque on the lake at Putrajaya, then the limestone caves north of the city.",
        meals: "Breakfast & dinner",
        overnight: "Kuala Lumpur",
      },
      {
        day: 5,
        title: "Melaka",
        description:
          "A day trip south to the old trading port and its Dutch and Portuguese quarter.",
        meals: "Breakfast & dinner",
        overnight: "Kuala Lumpur",
      },
      {
        day: 6,
        title: "Kuala Lumpur, Singapore",
        description: "South across the causeway.",
        meals: "Breakfast & dinner",
        overnight: "Singapore",
      },
      {
        day: 7,
        title: "Singapore",
        description:
          "Gardens by the Bay, Marina Bay and the Sultan Mosque in the Kampong Glam quarter.",
        meals: "Breakfast & dinner",
        overnight: "Singapore",
      },
      {
        day: 8,
        title: "Singapore",
        description: "Sentosa and a free afternoon.",
        meals: "Breakfast",
        overnight: "Singapore",
      },
      {
        day: 9,
        title: "Singapore, Bali",
        description: "Fly to Denpasar and transfer to the hotel.",
        meals: "Breakfast & dinner",
        overnight: "Bali",
      },
      {
        day: 10,
        title: "Ubud",
        description:
          "The rice terraces, the artists' village and the craft workshops inland.",
        meals: "Breakfast & dinner",
        overnight: "Bali",
      },
      {
        day: 11,
        title: "Bali",
        description: "Temples on the coast and the cliffs at Uluwatu.",
        meals: "Breakfast & dinner",
        overnight: "Bali",
      },
      {
        day: 12,
        title: "Bali",
        description: "A free day.",
        meals: "Breakfast",
        overnight: "Bali",
      },
      {
        day: 13,
        title: "Bali",
        description: "A final free day and farewell dinner.",
        meals: "Breakfast & dinner",
        overnight: "Bali",
      },
      {
        day: 14,
        title: "Departure",
        description: "Transfer to Denpasar airport.",
        meals: "Breakfast",
      },
    ],
    included: [
      "All airport transfers and touring in private air-conditioned vehicles",
      "12 nights in 4★ hotels, double or twin sharing",
      "Daily breakfast and dinner as per the itinerary",
      "Internal flights Kuala Lumpur, Singapore, Bali",
      "All entrance fees listed in the itinerary",
      "Experienced English-speaking tour leader throughout",
    ],
    notIncluded: [
      "International airfare, we are glad to arrange this separately",
      "Lunches except where stated",
      "Travel insurance",
      "Personal expenses",
      "Tips for the guide and driver",
    ],
    pricing: {
      note: "Pricing for this departure is confirmed on request. Please contact us for the current per-person rate.",
    },
    featured: true,
  } /* ---------------------------------------------------------------- */,
  /* 4. Morocco & Spain, real brochure data                            */
  /* ---------------------------------------------------------------- */
  {
    slug: "morocco-spain",
    name: "Morocco, Andalusia & Madrid",
    shortName: "Morocco & Spain",
    region: "Africa",
    type: "both",
    dateLabel: "18 to 28 Oct 2026",
    startDate: "2026-10-18",
    endDate: "2026-10-28",
    duration: "10 days / 9 nights",
    groupSize: "10 to 20 guests",
    summary:
      "Marrakech to Madrid by way of the Tangier ferry, the two shores of the Strait, and eight centuries of Andalusi history.",
    overview: [
      "Islam reached Morocco in 680 CE, and crossed the Strait into the Iberian peninsula three decades later. This tour follows that crossing in the right order: first the Moroccan cities the movement came from, then the Andalusi cities it built.",
      "In Morocco we take in Casablanca, Marrakech, Rabat and Tangier. Then a fast ferry carries us over to Tarifa in about forty-five minutes, and we continue through Seville, Cordoba and Granada, the Mezquita, Medinat Azahara and the Alhambra, before finishing in Madrid by way of Toledo.",
      "The group travels with an English-speaking Muslim guide throughout, and we eat at halal restaurants for the whole trip on both sides of the water.",
    ],
    heroImage: {
      src: "/images/destinations/morocco-spain-cordoba.webp",
      alt: "The arches of the Mezquita of Cordoba",
    },
    highlights: [
      "Casablanca",
      "Marrakech",
      "Bahia Palace",
      "Rabat",
      "Tangier",
      "Fast ferry to Tarifa",
      "Seville",
      "Mezquita of Cordoba",
      "Medinat Azahara",
      "Alhambra of Granada",
      "Toledo",
      "Madrid",
    ],
    itineraryIsPlaceholder: false,
    itinerary: [
      {
        day: 1,
        date: "Sun 18 Oct",
        title: "Depart the United States",
        description: "Overnight flight to Casablanca.",
      },
      {
        day: 2,
        date: "Mon 19 Oct",
        title: "Arrive Casablanca",
        description: "Met on arrival and transferred to the hotel.",
        overnight: "Casablanca",
      },
      {
        day: 3,
        date: "Tue 20 Oct",
        title: "Casablanca, Marrakech",
        description: "South to Marrakech.",
        meals: "Breakfast & dinner",
        overnight: "Marrakech",
      },
      {
        day: 4,
        date: "Wed 21 Oct",
        title: "Marrakech, Casablanca",
        description: "Marrakech, including the Bahia Palace, before returning north.",
        meals: "Breakfast & dinner",
        overnight: "Casablanca",
      },
      {
        day: 5,
        date: "Thu 22 Oct",
        title: "Casablanca, Rabat, Tangier",
        description: "The capital at Rabat, then on to Tangier on the Strait.",
        meals: "Breakfast & dinner",
        overnight: "Tangier",
      },
      {
        day: 6,
        date: "Fri 23 Oct",
        title: "Tangier, Tarifa, Seville",
        description:
          "The fast ferry across to Spain, roughly forty-five minutes, then on to Seville.",
        meals: "Breakfast & dinner",
        overnight: "Seville",
      },
      {
        day: 7,
        date: "Sat 24 Oct",
        title: "Seville, Cordoba",
        description: "Seville in the morning, then Cordoba and the Mezquita.",
        meals: "Breakfast & dinner",
        overnight: "Cordoba",
      },
      {
        day: 8,
        date: "Sun 25 Oct",
        title: "Cordoba, Granada",
        description: "Medinat Azahara outside Cordoba, then east to Granada.",
        meals: "Breakfast & dinner",
        overnight: "Granada",
      },
      {
        day: 9,
        date: "Mon 26 Oct",
        title: "Granada, Toledo, Madrid",
        description: "The Alhambra, then north through Toledo to Madrid.",
        meals: "Breakfast & dinner",
        overnight: "Madrid",
      },
      {
        day: 10,
        date: "Tue 27 Oct",
        title: "Madrid",
        description: "A full day in the Spanish capital.",
        meals: "Breakfast & dinner",
        overnight: "Madrid",
      },
      {
        day: 11,
        date: "Wed 28 Oct",
        title: "Departure",
        description: "Transfer to Madrid airport for the flight home.",
        meals: "Breakfast",
      },
    ],
    hotels: [
      "Bab Hotel, Marrakech",
      "Kenzi Basma, Casablanca",
      "Hilton Garden Inn Tanger City Centre",
      "Exe Sevilla Macarena",
      "Eurostars Azahar, Cordoba",
      "Gran Hotel Luna de Granada",
      "Exe Plaza, Madrid",
    ],
    included: [
      "Private transportation throughout in a comfortable coach with a Muslim driver",
      "Fast ferry Tangier, Tarifa, roughly 45 minutes crossing",
      "9 nights in 4★ hotels, double or twin sharing",
      "Buffet breakfast and dinner daily",
      "English-speaking Muslim tour guide with the group full time",
      "Entrance fees: Bahia Palace, Mezquita of Cordoba, Medinat Azahara and the Alhambra",
      "Halal restaurants throughout",
      "Free Wi-Fi in the hotels",
      "One bottle of water per person per day in the coach",
    ],
    notIncluded: [
      "International airfare, we can arrange flights from any city in the US or Canada and invoice separately",
      "Lunches",
      "Extras at the hotels",
      "Personal expenses",
      "Tips for the guide, approximately $6 per person per day is customary",
    ],
    pricing: {
      perPersonUSD: 2367,
      singleSupplementUSD: 995,
    },
    brochureSlug: "morocco-spain-2026",
    featured: true,
  } /* ---------------------------------------------------------------- */,
  /* 5. Jordan & Jerusalem                                              */
  /* ---------------------------------------------------------------- */
  {
    slug: "jordan-jerusalem",
    name: "Jordan & Jerusalem",
    region: "Middle East",
    type: "group",
    dateLabel: "Oct / Nov 2026",
    startDate: "2026-10-01",
    duration: "8 days / 7 nights",
    groupSize: "10 to 20 guests",
    summary:
      "Al-Aqsa and the Dome of the Rock, the maqamat of the Companions in Jordan, and the Siq at Petra.",
    overview: [
      "This is the tour people ask us about most, and with reason. Al-Masjid Al-Aqsa is the third holiest site in Islam and the first qiblah, and standing in the Haram al-Sharif is something most travellers remember for the rest of their lives.",
      "Jordan holds more than most visitors expect. We visit the maqam of Abu Dharr Al-Ghaffari, the shrine of Prophet Nuh (AS) at Kerak, and at Al-Mazar Al-Shamali the maqamat of Ja'far bin Abi Talib, Zaid bin Harithah and Abdullah bin Rawahah, the three commanders who fell at Mu'tah. We also see the crusader castle that Salahuddin Ayubi took.",
      "Then Petra, reached on foot through the Siq, and across to Jerusalem, Hebron, Bethlehem, Jericho and the coast at Jaffa and Tel Aviv. Travel in this region can be affected by conditions on the ground, and we adjust the programme when we must, safety comes before the itinerary, always.",
    ],
    heroImage: {
      src: "/images/destinations/jerusalem-dome-of-the-rock.webp",
      alt: "The Dome of the Rock in the Haram al-Sharif, Jerusalem",
    },
    highlights: [
      "Al-Masjid Al-Aqsa",
      "Dome of the Rock",
      "Maqam of Abu Dharr Al-Ghaffari",
      "Shrine of Prophet Nuh (AS), Kerak",
      "Al-Mazar Al-Shamali",
      "Petra and the Siq",
      "Hebron",
      "Bethlehem",
      "Jericho",
      "Jaffa and Tel Aviv",
    ],
    itineraryIsPlaceholder: true,
    itinerary: [
      {
        day: 1,
        title: "Depart North America",
        description: "Overnight flight to Amman.",
      },
      {
        day: 2,
        title: "Arrive Amman",
        description:
          "Met at Queen Alia International Airport and transferred to the hotel.",
        overnight: "Amman",
      },
      {
        day: 3,
        title: "Amman, the northern maqamat",
        description:
          "The maqam of Abu Dharr Al-Ghaffari, and at Al-Mazar Al-Shamali the maqamat of Ja'far bin Abi Talib, Zaid bin Harithah and Abdullah bin Rawahah.",
        meals: "Breakfast & dinner",
        overnight: "Amman",
      },
      {
        day: 4,
        title: "Kerak, Petra",
        description:
          "The shrine of Prophet Nuh (AS) at Kerak and the crusader castle taken by Salahuddin Ayubi, then south to Petra.",
        meals: "Breakfast & dinner",
        overnight: "Petra",
      },
      {
        day: 5,
        title: "Petra",
        description:
          "A full day at Petra, entering on foot through the Siq to the Treasury.",
        meals: "Breakfast & dinner",
        overnight: "Petra",
      },
      {
        day: 6,
        title: "Cross to Jerusalem",
        description:
          "The border crossing and transfer to Jerusalem, with the afternoon at the Haram al-Sharif, Al-Aqsa and the Dome of the Rock.",
        meals: "Breakfast & dinner",
        overnight: "Jerusalem",
      },
      {
        day: 7,
        title: "Hebron & Bethlehem",
        description:
          "The Ibrahimi Mosque at Hebron and on to Bethlehem, returning to Jerusalem in the evening.",
        meals: "Breakfast & dinner",
        overnight: "Jerusalem",
      },
      {
        day: 8,
        title: "Jericho, Jaffa & departure",
        description:
          "Jericho and the coast at Jaffa and Tel Aviv before the departure transfer.",
        meals: "Breakfast",
      },
    ],
    included: [
      "All airport transfers and touring in private air-conditioned vehicles",
      "6 nights in 4★ hotels, double or twin sharing",
      "Daily breakfast and dinner",
      "English-speaking Muslim guide throughout",
      "All entrance fees listed in the itinerary",
      "Border crossing assistance",
    ],
    notIncluded: [
      "International airfare, we are glad to arrange this separately",
      "Visa fees and border taxes",
      "Lunches",
      "Travel insurance",
      "Personal expenses",
      "Tips for the guide and driver",
    ],
    pricing: {
      note: "Pricing for this departure is confirmed on request. Please contact us for the current per-person rate.",
    },
    brochureSlug: "jordan-jerusalem-2026",
    featured: true,
  } /* ---------------------------------------------------------------- */,
  /* 6. China                                                           */
  /* ---------------------------------------------------------------- */
  {
    slug: "china",
    name: "China, Beijing, Xi'an & Shanghai",
    shortName: "China",
    region: "Asia",
    type: "private",
    dateLabel: "Any time of year",
    duration: "10 days / 9 nights",
    groupSize: "Any number of persons",
    summary:
      "The eastern end of the Silk Road, the Great Mosque of Xi'an, the Terracotta Army, and thirteen centuries of Muslim China.",
    overview: [
      "Islam reached China by sea and by land within a few decades of the Prophet ﷺ, and the Hui community has been there ever since. The Great Mosque of Xi'an, founded in 742 CE, is the clearest expression of what that produced, a mosque built entirely in Chinese architectural language, with courtyards and timber pavilions in place of domes and minarets.",
      "Xi'an sits at the eastern end of the Silk Road and still has a working Muslim quarter around the mosque. We spend proper time there, alongside the Terracotta Army and the old city walls.",
      "Beijing and Shanghai fill out the picture, the Forbidden City and the Great Wall in the north, and the contrast of Shanghai's waterfront in the east. This tour runs as a private departure, so the pace and the dates are yours.",
    ],
    heroImage: {
      src: "/images/destinations/china-great-wall.webp",
      alt: "The Great Wall of China winding along a forested ridge",
    },
    highlights: [
      "Great Mosque of Xi'an",
      "Muslim Quarter, Xi'an",
      "Terracotta Army",
      "Xi'an city walls",
      "The Great Wall",
      "Forbidden City",
      "Temple of Heaven",
      "The Bund, Shanghai",
    ],
    itineraryIsPlaceholder: true,
    itinerary: [
      {
        day: 1,
        title: "Depart North America",
        description: "Overnight flight to Beijing.",
      },
      {
        day: 2,
        title: "Arrive Beijing",
        description: "Met on arrival and transferred to the hotel.",
        overnight: "Beijing",
      },
      {
        day: 3,
        title: "Beijing",
        description: "Tiananmen Square, the Forbidden City and the Temple of Heaven.",
        meals: "Breakfast & dinner",
        overnight: "Beijing",
      },
      {
        day: 4,
        title: "The Great Wall",
        description: "A full day at the Mutianyu section of the wall.",
        meals: "Breakfast & dinner",
        overnight: "Beijing",
      },
      {
        day: 5,
        title: "Beijing, Xi'an",
        description: "High-speed rail south-west to Xi'an.",
        meals: "Breakfast & dinner",
        overnight: "Xi'an",
      },
      {
        day: 6,
        title: "Xi'an",
        description:
          "The Great Mosque of Xi'an and the Muslim Quarter around it, and the old city walls.",
        meals: "Breakfast & dinner",
        overnight: "Xi'an",
      },
      {
        day: 7,
        title: "Terracotta Army",
        description:
          "The excavation pits outside the city, and the Big Wild Goose Pagoda.",
        meals: "Breakfast & dinner",
        overnight: "Xi'an",
      },
      {
        day: 8,
        title: "Xi'an, Shanghai",
        description: "High-speed rail east to Shanghai.",
        meals: "Breakfast & dinner",
        overnight: "Shanghai",
      },
      {
        day: 9,
        title: "Shanghai",
        description: "The Bund, the Yu Garden and the old city.",
        meals: "Breakfast & dinner",
        overnight: "Shanghai",
      },
      {
        day: 10,
        title: "Departure",
        description: "Transfer to Shanghai airport.",
        meals: "Breakfast",
      },
    ],
    included: [
      "All airport transfers and touring in private air-conditioned vehicles",
      "8 nights in 4★ hotels, double or twin sharing",
      "Daily breakfast and dinner at halal restaurants",
      "High-speed rail Beijing, Xi'an, Shanghai",
      "English-speaking Muslim guide throughout",
      "All entrance fees listed in the itinerary",
    ],
    notIncluded: [
      "International airfare, we are glad to arrange this separately",
      "Chinese visa fees",
      "Lunches",
      "Travel insurance",
      "Personal expenses",
      "Tips for the guide and driver",
    ],
    pricing: {
      note: "Private tours are quoted to your dates and group size. Tell us when you would like to travel and how many are coming, and we will send a full costing.",
    },
    brochureSlug: "china-2027",
  } /* ---------------------------------------------------------------- */,
  /* 7. Balkans                                                         */
  /* ---------------------------------------------------------------- */
  {
    slug: "balkans",
    name: "The Balkans, Bosnia, Croatia, Montenegro, Albania & Kosovo",
    shortName: "Balkans",
    region: "Europe",
    type: "both",
    dateLabel: "Sep 2026",
    startDate: "2026-09-01",
    duration: "12 days / 11 nights",
    groupSize: "10 to 20 guests",
    summary:
      "Five countries, five centuries of Ottoman heritage, and a Muslim community in Europe that has been there since the fifteenth century.",
    overview: [
      "The Balkans hold the oldest continuously established Muslim communities in Europe. Ottoman rule left mosques, bridges, bazaars and hammams across the peninsula, and in Bosnia, Albania and Kosovo the communities that built them are still there.",
      "We begin in Sarajevo, the Gazi Husrev-beg Mosque, the old Baščaršija bazaar, and a city whose recent history is impossible to walk past. Mostar and its rebuilt bridge follow, then the Adriatic coast through Croatia and Montenegro.",
      "The last stretch turns inland to Albania and Kosovo, where the Ottoman towns of Berat and Gjirokastër and the mosques of Prizren are still comparatively unvisited.",
    ],
    heroImage: {
      src: "/images/destinations/balkans-bosnia.webp",
      alt: "The old bridge at Mostar, Bosnia and Herzegovina",
    },
    highlights: [
      "Sarajevo",
      "Gazi Husrev-beg Mosque",
      "Baščaršija",
      "Mostar",
      "Dubrovnik",
      "Kotor",
      "Berat",
      "Gjirokastër",
      "Prizren",
      "Pristina",
    ],
    itineraryIsPlaceholder: true,
    itinerary: [
      {
        day: 1,
        title: "Depart North America",
        description: "Overnight flight to Sarajevo.",
      },
      {
        day: 2,
        title: "Arrive Sarajevo",
        description: "Met on arrival and transferred to the hotel.",
        overnight: "Sarajevo",
      },
      {
        day: 3,
        title: "Sarajevo",
        description:
          "The Gazi Husrev-beg Mosque, the Baščaršija bazaar and the old quarter.",
        meals: "Breakfast & dinner",
        overnight: "Sarajevo",
      },
      {
        day: 4,
        title: "Sarajevo",
        description: "The tunnel museum and the hills above the city.",
        meals: "Breakfast & dinner",
        overnight: "Sarajevo",
      },
      {
        day: 5,
        title: "Sarajevo, Mostar",
        description: "South through the Neretva valley to Mostar and the old bridge.",
        meals: "Breakfast & dinner",
        overnight: "Mostar",
      },
      {
        day: 6,
        title: "Mostar, Dubrovnik",
        description: "To the Adriatic and the walled city of Dubrovnik.",
        meals: "Breakfast & dinner",
        overnight: "Dubrovnik",
      },
      {
        day: 7,
        title: "Dubrovnik, Kotor",
        description: "The bay of Kotor in Montenegro.",
        meals: "Breakfast & dinner",
        overnight: "Kotor",
      },
      {
        day: 8,
        title: "Kotor, Tirana",
        description: "South into Albania.",
        meals: "Breakfast & dinner",
        overnight: "Tirana",
      },
      {
        day: 9,
        title: "Berat",
        description: "The Ottoman hill town of Berat.",
        meals: "Breakfast & dinner",
        overnight: "Tirana",
      },
      {
        day: 10,
        title: "Tirana, Prizren",
        description: "East into Kosovo and the mosques of Prizren.",
        meals: "Breakfast & dinner",
        overnight: "Prizren",
      },
      {
        day: 11,
        title: "Prizren, Pristina",
        description: "The Kosovan capital.",
        meals: "Breakfast & dinner",
        overnight: "Pristina",
      },
      {
        day: 12,
        title: "Departure",
        description: "Transfer to Pristina airport.",
        meals: "Breakfast",
      },
    ],
    included: [
      "All airport transfers and touring in private air-conditioned vehicles",
      "10 nights in 4★ hotels, double or twin sharing",
      "Daily breakfast and dinner",
      "English-speaking Muslim guide throughout",
      "All entrance fees listed in the itinerary",
    ],
    notIncluded: [
      "International airfare, we are glad to arrange this separately",
      "Lunches",
      "Travel insurance",
      "Personal expenses",
      "Tips for the guide and driver",
    ],
    pricing: {
      note: "Pricing for this departure is confirmed on request. Please contact us for the current per-person rate.",
    },
    featured: true,
  } /* ---------------------------------------------------------------- */,
  /* 8. Pakistan                                                        */
  /* ---------------------------------------------------------------- */
  {
    slug: "pakistan",
    name: "Pakistan",
    region: "Asia",
    type: "both",
    dateLabel: "18 to 31 Oct 2026",
    startDate: "2026-10-18",
    endDate: "2026-10-31",
    duration: "14 days",
    groupSize: "10 to 20 guests",
    summary:
      "Lahore's Mughal heart, the Karakoram mountains, and the Indus valley, a country very few tour operators run properly.",
    overview: [
      "Pakistan is one of the most rewarding and least visited destinations we operate. The Mughal architecture in Lahore is on the same level as anything in India, the Badshahi Mosque, the Lahore Fort, the Shalimar Gardens, and it is comparatively uncrowded.",
      "North of Islamabad the country changes completely. The Karakoram Highway climbs into the Hunza valley beneath some of the highest mountains on earth, and the drive itself is one of the great journeys anywhere.",
      "We travel with local guides who know the ground, and the routing is planned around road conditions and daylight rather than squeezing in extra stops.",
    ],
    heroImage: {
      src: "/images/destinations/pakistan-faisal-mosque.webp",
      alt: "Faisal Mosque in Islamabad beneath the Margalla Hills at dusk",
    },
    highlights: [
      "Badshahi Mosque, Lahore",
      "Lahore Fort",
      "Shalimar Gardens",
      "Wagah border",
      "Faisal Mosque, Islamabad",
      "Taxila",
      "Karakoram Highway",
      "Hunza Valley",
      "Baltit Fort",
    ],
    itineraryIsPlaceholder: true,
    itinerary: [
      {
        day: 1,
        title: "Depart North America",
        description: "Overnight flight to Lahore.",
      },
      {
        day: 2,
        title: "Arrive Lahore",
        description: "Met on arrival and transferred to the hotel.",
        overnight: "Lahore",
      },
      {
        day: 3,
        title: "Lahore",
        description: "The Badshahi Mosque, the Lahore Fort and the walled city.",
        meals: "Breakfast & dinner",
        overnight: "Lahore",
      },
      {
        day: 4,
        title: "Lahore",
        description:
          "The Shalimar Gardens, the tomb of Jahangir and the Wagah border ceremony.",
        meals: "Breakfast & dinner",
        overnight: "Lahore",
      },
      {
        day: 5,
        title: "Lahore, Islamabad",
        description: "North to the capital.",
        meals: "Breakfast & dinner",
        overnight: "Islamabad",
      },
      {
        day: 6,
        title: "Islamabad & Taxila",
        description: "The Faisal Mosque and the Gandhara remains at Taxila.",
        meals: "Breakfast & dinner",
        overnight: "Islamabad",
      },
      {
        day: 7,
        title: "Fly to Gilgit",
        description:
          "The mountain flight north, conditions permitting, and on into the valley.",
        meals: "Breakfast & dinner",
        overnight: "Karimabad",
      },
      {
        day: 8,
        title: "Hunza",
        description: "Baltit Fort and the villages of the upper valley.",
        meals: "Breakfast & dinner",
        overnight: "Karimabad",
      },
      {
        day: 9,
        title: "Hunza",
        description: "Attabad Lake and the Passu cones.",
        meals: "Breakfast & dinner",
        overnight: "Karimabad",
      },
      {
        day: 10,
        title: "Karakoram Highway",
        description: "The drive south along the Indus.",
        meals: "Breakfast & dinner",
        overnight: "Chilas",
      },
      {
        day: 11,
        title: "To Islamabad",
        description: "Continuing south through the Babusar or Karakoram route.",
        meals: "Breakfast & dinner",
        overnight: "Islamabad",
      },
      {
        day: 12,
        title: "Islamabad",
        description: "A free day and time for gifts.",
        meals: "Breakfast & dinner",
        overnight: "Islamabad",
      },
      {
        day: 13,
        title: "Islamabad",
        description: "Murree and the hills above the capital.",
        meals: "Breakfast & dinner",
        overnight: "Islamabad",
      },
      {
        day: 14,
        title: "Departure",
        description: "Transfer to Islamabad airport.",
        meals: "Breakfast",
      },
    ],
    included: [
      "All airport transfers and touring in private air-conditioned vehicles",
      "12 nights in the best available hotels, double or twin sharing",
      "Daily breakfast and dinner",
      "Domestic flight Islamabad, Gilgit where operating",
      "English-speaking guide throughout",
      "All entrance fees listed in the itinerary",
    ],
    notIncluded: [
      "International airfare, we are glad to arrange this separately",
      "Pakistani visa fees",
      "Lunches",
      "Travel insurance",
      "Personal expenses",
      "Tips for the guide and driver",
    ],
    pricing: {
      note: "Pricing for this departure is confirmed on request. Please contact us for the current per-person rate.",
    },
    featured: true,
  } /* ---------------------------------------------------------------- */,
  /* 9. Uzbekistan                                                      */
  /* ---------------------------------------------------------------- */
  {
    slug: "uzbekistan",
    name: "Uzbekistan, Tashkent, Samarkand & Bukhara",
    shortName: "Uzbekistan",
    region: "Central Asia",
    type: "both",
    dateLabel: "Oct 2026",
    startDate: "2026-10-01",
    duration: "9 days / 8 nights",
    groupSize: "10 to 20 guests",
    summary:
      "The Registan, the Bibi-Khanym mosque, and the resting place of Imam al-Bukhari, the intellectual heart of the Islamic world.",
    overview: [
      "For several centuries the scholarship that shaped Islamic thought came out of Transoxiana. Imam al-Bukhari, Imam at-Tirmidhi and al-Khwarizmi all came from this ground, and the madrasas of Samarkand and Bukhara were the universities of their age.",
      "Samarkand still carries it in its architecture, the Registan ensemble, the Bibi-Khanym mosque, the Shah-i-Zinda necropolis and the Gur-e-Amir. We also visit the complex at Hartang outside the city where Imam al-Bukhari is buried.",
      "Bukhara is quieter and older, and better preserved as a whole city rather than a set of monuments. The Kalyan minaret has stood since 1127; Genghis Khan is said to have left it alone.",
    ],
    heroImage: {
      src: "/images/destinations/uzbekistan-samarkand.webp",
      alt: "The Bibi-Khanym Mosque in Samarkand, Uzbekistan",
    },
    highlights: [
      "Registan, Samarkand",
      "Bibi-Khanym Mosque",
      "Shah-i-Zinda",
      "Gur-e-Amir",
      "Tomb of Imam al-Bukhari",
      "Kalyan Minaret, Bukhara",
      "Ark Fortress",
      "Lyab-i-Hauz",
      "Tashkent",
    ],
    itineraryIsPlaceholder: true,
    itinerary: [
      {
        day: 1,
        title: "Depart North America",
        description: "Overnight flight to Tashkent.",
      },
      {
        day: 2,
        title: "Arrive Tashkent",
        description: "Met on arrival and transferred to the hotel.",
        overnight: "Tashkent",
      },
      {
        day: 3,
        title: "Tashkent",
        description: "The Hazrati Imam complex, the Uthman Qur'an, and the old city.",
        meals: "Breakfast & dinner",
        overnight: "Tashkent",
      },
      {
        day: 4,
        title: "Tashkent, Samarkand",
        description: "High-speed rail to Samarkand.",
        meals: "Breakfast & dinner",
        overnight: "Samarkand",
      },
      {
        day: 5,
        title: "Samarkand",
        description: "The Registan, the Bibi-Khanym Mosque and the Gur-e-Amir.",
        meals: "Breakfast & dinner",
        overnight: "Samarkand",
      },
      {
        day: 6,
        title: "Samarkand",
        description:
          "Shah-i-Zinda, Ulugh Beg's observatory, and the tomb of Imam al-Bukhari at Hartang.",
        meals: "Breakfast & dinner",
        overnight: "Samarkand",
      },
      {
        day: 7,
        title: "Samarkand, Bukhara",
        description: "West across the steppe to Bukhara.",
        meals: "Breakfast & dinner",
        overnight: "Bukhara",
      },
      {
        day: 8,
        title: "Bukhara",
        description:
          "The Kalyan minaret and mosque, the Ark fortress, the Samanid mausoleum and Lyab-i-Hauz.",
        meals: "Breakfast & dinner",
        overnight: "Bukhara",
      },
      {
        day: 9,
        title: "Departure",
        description: "Transfer for the flight home.",
        meals: "Breakfast",
      },
    ],
    included: [
      "All airport and station transfers and touring in private air-conditioned vehicles",
      "7 nights in 4★ hotels, double or twin sharing",
      "Daily breakfast and dinner",
      "High-speed rail Tashkent, Samarkand",
      "English-speaking Muslim guide throughout",
      "All entrance fees listed in the itinerary",
    ],
    notIncluded: [
      "International airfare, we are glad to arrange this separately",
      "Lunches",
      "Travel insurance",
      "Personal expenses",
      "Tips for the guide and driver",
    ],
    pricing: {
      note: "Pricing for this departure is confirmed on request. Please contact us for the current per-person rate.",
    },
    brochureSlug: "uzbekistan-2026",
    featured: true,
  } /* ---------------------------------------------------------------- */,
  /* 10. Turkey                                                         */
  /* ---------------------------------------------------------------- */
  {
    slug: "turkey",
    name: "Turkey, Istanbul, Bursa, Cappadocia & Konya",
    shortName: "Turkey",
    region: "Middle East",
    type: "private",
    dateLabel: "Any time of year",
    duration: "10 days / 9 nights",
    groupSize: "Any number of persons",
    summary:
      "Ottoman Istanbul, the first capital at Bursa, the rock valleys of Cappadocia, and Rumi's Konya.",
    overview: [
      "Istanbul alone could fill a fortnight. The Sultanahmet mosque, the Süleymaniye, Topkapı and the sacred relics, and the Bosphorus dividing the city between two continents, we give it four days rather than the usual two.",
      "Bursa was the first Ottoman capital and still has the Green Mosque and the Grand Mosque with its twenty domes. Konya holds the tomb of Mevlana Jalaluddin Rumi, and remains a place of visitation rather than a museum stop.",
      "Cappadocia is the outlier, volcanic valleys carved into churches, houses and underground cities. It photographs well, but it is the underground cities that stay with people.",
    ],
    heroImage: {
      src: "/images/destinations/turkey-hagia-sophia.webp",
      alt: "Hagia Sophia in Istanbul",
    },
    highlights: [
      "Sultanahmet Mosque",
      "Hagia Sophia",
      "Topkapı Palace",
      "Süleymaniye Mosque",
      "Bosphorus cruise",
      "Grand Bazaar",
      "Bursa",
      "Cappadocia",
      "Konya and the tomb of Mevlana",
    ],
    itineraryIsPlaceholder: true,
    itinerary: [
      {
        day: 1,
        title: "Depart North America",
        description: "Overnight flight to Istanbul.",
      },
      {
        day: 2,
        title: "Arrive Istanbul",
        description: "Met on arrival and transferred to the hotel.",
        overnight: "Istanbul",
      },
      {
        day: 3,
        title: "Istanbul",
        description: "The Sultanahmet Mosque, Hagia Sophia and the Hippodrome.",
        meals: "Breakfast & dinner",
        overnight: "Istanbul",
      },
      {
        day: 4,
        title: "Istanbul",
        description:
          "Topkapı Palace and the sacred relics, and the Süleymaniye Mosque.",
        meals: "Breakfast & dinner",
        overnight: "Istanbul",
      },
      {
        day: 5,
        title: "Istanbul",
        description: "A Bosphorus cruise, the Grand Bazaar and the spice market.",
        meals: "Breakfast & dinner",
        overnight: "Istanbul",
      },
      {
        day: 6,
        title: "Bursa",
        description:
          "The first Ottoman capital, the Green Mosque and the Grand Mosque.",
        meals: "Breakfast & dinner",
        overnight: "Bursa",
      },
      {
        day: 7,
        title: "Fly to Cappadocia",
        description: "The rock valleys, Göreme and an underground city.",
        meals: "Breakfast & dinner",
        overnight: "Cappadocia",
      },
      {
        day: 8,
        title: "Cappadocia",
        description: "Sunrise over the valleys, and the craft workshops at Avanos.",
        meals: "Breakfast & dinner",
        overnight: "Cappadocia",
      },
      {
        day: 9,
        title: "Konya",
        description: "The tomb of Mevlana Jalaluddin Rumi.",
        meals: "Breakfast & dinner",
        overnight: "Konya",
      },
      {
        day: 10,
        title: "Departure",
        description: "Transfer for the flight home.",
        meals: "Breakfast",
      },
    ],
    included: [
      "All airport transfers and touring in private air-conditioned vehicles",
      "8 nights in 4★ hotels, double or twin sharing",
      "Daily breakfast and dinner",
      "Domestic flights within Turkey",
      "English-speaking Muslim guide throughout",
      "All entrance fees listed in the itinerary",
    ],
    notIncluded: [
      "International airfare, we are glad to arrange this separately",
      "Hot-air balloon flight in Cappadocia, which is optional and weather-dependent",
      "Lunches",
      "Travel insurance",
      "Personal expenses",
      "Tips for the guide and driver",
    ],
    pricing: {
      note: "Private tours are quoted to your dates and group size. Tell us when you would like to travel and how many are coming, and we will send a full costing.",
    },
  } /* ---------------------------------------------------------------- */,
  /* 11. Egypt, real brochure data                                     */
  /* ---------------------------------------------------------------- */
  {
    slug: "egypt",
    name: "Egypt Discovery Tour with Luxury Nile Cruise",
    shortName: "Egypt",
    region: "Africa",
    type: "both",
    dateLabel: "02 to 10 Nov 2026",
    startDate: "2026-11-02",
    endDate: "2026-11-10",
    duration: "8 nights / 9 days",
    groupSize: "10 to 20 guests",
    summary:
      "Giza and the Grand Egyptian Museum, three nights sailing the Nile from Aswan to Luxor, and the first mosque built in Africa.",
    overview: [
      "Egypt is two tours in one. There is the pharaonic Egypt everyone pictures, Giza, the Sphinx, the Valley of the Kings, and there is Islamic Cairo, which most itineraries skip almost entirely. We do both properly.",
      "The middle of the trip is spent on the river. Three nights on a five-star Nile cruise from Aswan down to Luxor, stopping at Kom Ombo and Edfu, is the most restful way to see Upper Egypt and by some distance the most pleasant.",
      "In Old Cairo we visit the Amr Ibn Al-Aas Mosque, the first mosque built anywhere in Africa, founded in 641 CE. The Grand Egyptian Museum and the National Museum of Egyptian Civilization, including the Royal Mummies Hall, complete the picture.",
    ],
    heroImage: {
      src: "/images/destinations/egypt-giza.webp",
      alt: "The pyramids of Giza outside Cairo",
    },
    highlights: [
      "Giza pyramids and the Sphinx",
      "Grand Egyptian Museum",
      "Aswan High Dam",
      "Philae Temple",
      "Kom Ombo",
      "Temple of Horus, Edfu",
      "Karnak and Luxor Temples",
      "Valley of the Kings",
      "Amr Ibn Al-Aas Mosque",
      "Khan El Khalili",
    ],
    itineraryIsPlaceholder: false,
    itinerary: [
      {
        day: 1,
        date: "02 Nov",
        title: "Arrival in Cairo",
        description:
          "Arrival at Cairo International Airport, where you will be met and assisted by our representative. Transfer to your hotel and check in.",
        meals: "Dinner",
        overnight: "Cairo",
      },
      {
        day: 2,
        date: "03 Nov",
        title: "Giza Pyramids, Sphinx & the Grand Egyptian Museum",
        description:
          "After breakfast, a full day guided tour of the Giza Plateau, the pyramids and the Sphinx, then the Grand Egyptian Museum, home to King Tut and treasures from the pyramids and more at Giza.",
        meals: "Breakfast & dinner",
        overnight: "Cairo",
      },
      {
        day: 3,
        date: "04 Nov",
        title: "Cairo, Aswan, Nile Cruise",
        description:
          "Breakfast at the hotel, followed by transfer to Cairo Airport for your flight to Aswan. Upon arrival, visit the High Dam, the Unfinished Obelisk and Philae Temple. Transfer to the Nile Cruise for embarkation.",
        meals: "Breakfast, lunch & dinner",
        overnight: "Nile Cruise",
      },
      {
        day: 4,
        date: "05 Nov",
        title: "Optional Abu Simbel excursion, Kom Ombo",
        description:
          "Early in the morning there is the possibility to join an optional excursion to Abu Simbel. Return to the cruise in Aswan and begin sailing towards Kom Ombo, unique for its twin temple dedicated to Sobek and Haroeris. Visit the temple of Kom Ombo before continuing the cruise to Edfu.",
        meals: "Breakfast, lunch & dinner",
        overnight: "Nile Cruise",
      },
      {
        day: 5,
        date: "06 Nov",
        title: "Edfu, Luxor",
        description:
          "Breakfast onboard. Visit the Temple of Horus at Edfu, then cruise on to Luxor, enjoying the view of the banks of the Nile.",
        meals: "Breakfast, lunch & dinner",
        overnight: "Nile Cruise",
      },
      {
        day: 6,
        date: "07 Nov",
        title: "Disembark, Luxor East Bank",
        description:
          "After breakfast, check out from the Nile Cruise and visit the Karnak Temple Complex and Luxor Temple on the East Bank. After the tour, transfer to your hotel in Luxor.",
        meals: "Breakfast",
        overnight: "Luxor",
      },
      {
        day: 7,
        date: "08 Nov",
        title: "Luxor West Bank, fly to Cairo",
        description:
          "After breakfast and check-out, a guided tour of the Valley of the Kings including the tomb of Tutankhamun, the Temple of Queen Hatshepsut and the Colossi of Memnon. Afterwards, transfer to Luxor domestic airport for the flight to Cairo and check in to your hotel.",
        meals: "Breakfast & dinner",
        overnight: "Cairo",
      },
      {
        day: 8,
        date: "09 Nov",
        title: "National Museum, Old Cairo & Khan El Khalili",
        description:
          "After breakfast, a guided tour of the National Museum of Egyptian Civilization including the Royal Mummies Hall. Continue to Old Cairo to visit the Amr Ibn Al-Aas Mosque, the first mosque built in Africa, and the Ben Ezra Synagogue. Afterwards, drive to the Khan El Khalili bazaar to explore the crafts and shops of Islamic Cairo.",
        meals: "Breakfast & dinner",
        overnight: "Cairo",
      },
      {
        day: 9,
        date: "10 Nov",
        title: "Departure",
        description:
          "Early morning transfer to Cairo International Airport for your departure flight.",
        meals: "Breakfast, or a breakfast box subject to the flight schedule",
      },
    ],
    hotels: [
      "Pyramids Cairo Suisse Hotel 5★, Cairo",
      "M/S Royal Lily or similar Nile Cruise 5★",
      "Jolie Ville Hotel & Spa Luxor 5★",
    ],
    included: [
      "Domestic flights, Cairo, Aswan and Luxor, Cairo",
      "Meet and assist at the airport",
      "Airport transfers and all transport by private air-conditioned vehicle",
      "4 nights in Cairo and 1 night in Luxor in 5★ hotels",
      "3 nights on a 5★ Nile cruise",
      "Daily breakfast and meals as per the itinerary",
      "All sightseeing and entrance fees",
      "Professional English-speaking Egyptologist guide",
    ],
    notIncluded: [
      "International airfare, we will help you to get your air ticket",
      "Tipping for guides, drivers, cruise staff and hotel personnel",
      "Travel insurance",
      "Beverages during meals",
      "Optional tours, including Abu Simbel",
      "Personal expenses such as laundry, telephone and minibar",
      "Any item not specifically mentioned under what is included",
    ],
    pricing: {
      perPersonUSD: 2343,
      singleSupplementUSD: 960,
    },
    brochureSlug: "egypt-2026",
    featured: true,
  } /* ---------------------------------------------------------------- */,
  /* 12. Spain & Portugal                                               */
  /* ---------------------------------------------------------------- */
  {
    slug: "spain-portugal",
    name: "Spain & Portugal",
    region: "Europe",
    type: "private",
    dateLabel: "Any time of year",
    duration: "11 days / 10 nights",
    groupSize: "Any number of persons",
    summary:
      "Al-Andalus at your own pace, Cordoba, Granada and Seville, then west into the Algarve and Lisbon.",
    overview: [
      "For nearly eight hundred years the Iberian peninsula was al-Andalus, and the evidence is still standing. The Mezquita at Cordoba, the Alhambra at Granada and the Giralda at Seville are the obvious ones, but the smaller towns of Andalusia carry it just as clearly.",
      "Portugal is the part most tours leave out. The Algarve was al-Gharb, and Silves was its capital, the red sandstone castle above the town is Almohad work. Lisbon and Sintra round out the trip.",
      "This runs as a private tour, so you set the dates and the pace. Families who want to slow down in one city rather than move every night can do exactly that.",
    ],
    heroImage: {
      src: "/images/destinations/spain-portugal.webp",
      alt: "Spain and Portugal, photograph to be supplied",
    },
    heroImageIsPlaceholder: true,
    highlights: [
      "Mezquita of Cordoba",
      "Alhambra of Granada",
      "Seville and the Giralda",
      "Ronda",
      "Silves castle",
      "The Algarve",
      "Lisbon",
      "Sintra",
      "Toledo",
      "Madrid",
    ],
    itineraryIsPlaceholder: true,
    itinerary: [
      {
        day: 1,
        title: "Depart North America",
        description: "Overnight flight to Madrid.",
      },
      {
        day: 2,
        title: "Arrive Madrid",
        description: "Met on arrival and transferred to the hotel.",
        overnight: "Madrid",
      },
      {
        day: 3,
        title: "Madrid & Toledo",
        description: "The capital, and the old city of Toledo to the south.",
        meals: "Breakfast & dinner",
        overnight: "Madrid",
      },
      {
        day: 4,
        title: "Madrid, Cordoba",
        description: "South to Cordoba and the Mezquita.",
        meals: "Breakfast & dinner",
        overnight: "Cordoba",
      },
      {
        day: 5,
        title: "Cordoba, Granada",
        description: "Medinat Azahara, then east to Granada.",
        meals: "Breakfast & dinner",
        overnight: "Granada",
      },
      {
        day: 6,
        title: "Granada",
        description: "The Alhambra and the Generalife gardens.",
        meals: "Breakfast & dinner",
        overnight: "Granada",
      },
      {
        day: 7,
        title: "Granada, Ronda, Seville",
        description: "The mountain town of Ronda, then on to Seville.",
        meals: "Breakfast & dinner",
        overnight: "Seville",
      },
      {
        day: 8,
        title: "Seville",
        description: "The Giralda, the Alcázar and the old quarter.",
        meals: "Breakfast & dinner",
        overnight: "Seville",
      },
      {
        day: 9,
        title: "Seville, Algarve, Lisbon",
        description: "West into Portugal by way of Silves and its Almohad castle.",
        meals: "Breakfast & dinner",
        overnight: "Lisbon",
      },
      {
        day: 10,
        title: "Lisbon & Sintra",
        description: "The Portuguese capital and the palaces at Sintra.",
        meals: "Breakfast & dinner",
        overnight: "Lisbon",
      },
      {
        day: 11,
        title: "Departure",
        description: "Transfer to Lisbon airport.",
        meals: "Breakfast",
      },
    ],
    included: [
      "All airport transfers and touring in private air-conditioned vehicles",
      "9 nights in 4★ hotels, double or twin sharing",
      "Daily breakfast and dinner at halal restaurants",
      "English-speaking Muslim guide throughout",
      "All entrance fees listed in the itinerary, including the Alhambra and the Mezquita",
    ],
    notIncluded: [
      "International airfare, we are glad to arrange this separately",
      "Lunches",
      "Travel insurance",
      "Personal expenses",
      "Tips for the guide and driver",
    ],
    pricing: {
      note: "Private tours are quoted to your dates and group size. Tell us when you would like to travel and how many are coming, and we will send a full costing.",
    },
  } /* ---------------------------------------------------------------- */,
  /* 13. Dubai & UAE                                                    */
  /* ---------------------------------------------------------------- */
  {
    slug: "dubai-uae",
    name: "Dubai & the UAE",
    shortName: "Dubai & UAE",
    region: "Middle East",
    type: "private",
    dateLabel: "Any time of year",
    duration: "7 days / 6 nights",
    groupSize: "Any number of persons",
    summary:
      "The Sheikh Zayed Grand Mosque, the old creek quarter, and the desert, an easy first trip for families.",
    overview: [
      "The UAE is one of the simplest destinations we run. Halal food is universal, prayer facilities are everywhere, flights from North America are direct, and the infrastructure makes it comfortable for older travellers and young children alike.",
      "The Sheikh Zayed Grand Mosque in Abu Dhabi is the centrepiece and genuinely deserves the reputation. In Dubai we balance the modern city against the older quarter along the creek at Deira and Bur Dubai, which is easy to miss entirely.",
      "A desert evening outside the city is usually the part families remember, and we build in a full free day for the beach or the malls.",
    ],
    heroImage: {
      src: "/images/destinations/dubai-uae.webp",
      alt: "Dubai and the UAE, photograph to be supplied",
    },
    heroImageIsPlaceholder: true,
    highlights: [
      "Sheikh Zayed Grand Mosque",
      "Burj Khalifa",
      "Dubai Creek",
      "Al Fahidi historic quarter",
      "Gold and spice souks",
      "Desert evening",
      "Palm Jumeirah",
    ],
    itineraryIsPlaceholder: true,
    itinerary: [
      {
        day: 1,
        title: "Arrive Dubai",
        description: "Met on arrival and transferred to the hotel.",
        overnight: "Dubai",
      },
      {
        day: 2,
        title: "Old Dubai",
        description: "The creek, the Al Fahidi quarter and the gold and spice souks.",
        meals: "Breakfast & dinner",
        overnight: "Dubai",
      },
      {
        day: 3,
        title: "Modern Dubai",
        description: "The Burj Khalifa, Dubai Mall and the Palm.",
        meals: "Breakfast & dinner",
        overnight: "Dubai",
      },
      {
        day: 4,
        title: "Abu Dhabi",
        description: "The Sheikh Zayed Grand Mosque and the corniche.",
        meals: "Breakfast & dinner",
        overnight: "Dubai",
      },
      {
        day: 5,
        title: "Desert",
        description: "A free morning, and a desert evening outside the city.",
        meals: "Breakfast & dinner",
        overnight: "Dubai",
      },
      {
        day: 6,
        title: "Free day",
        description: "The beach, the malls, or an optional trip to Sharjah.",
        meals: "Breakfast",
        overnight: "Dubai",
      },
      {
        day: 7,
        title: "Departure",
        description: "Transfer to Dubai airport.",
        meals: "Breakfast",
      },
    ],
    included: [
      "All airport transfers and touring in private air-conditioned vehicles",
      "6 nights in 4★ or 5★ hotels, double or twin sharing",
      "Daily breakfast and dinner",
      "English-speaking guide throughout",
      "All entrance fees listed in the itinerary",
    ],
    notIncluded: [
      "International airfare, we are glad to arrange this separately",
      "UAE visa where required",
      "Lunches",
      "Travel insurance",
      "Personal expenses",
      "Tips for the guide and driver",
    ],
    pricing: {
      note: "Private tours are quoted to your dates and group size. Tell us when you would like to travel and how many are coming, and we will send a full costing.",
    },
  } /* ---------------------------------------------------------------- */,
  /* 14. India                                                          */
  /* ---------------------------------------------------------------- */
  {
    slug: "india",
    name: "India, Delhi, Agra & Hyderabad",
    shortName: "India",
    region: "Asia",
    type: "private",
    dateLabel: "Any time of year",
    duration: "10 days / 9 nights",
    groupSize: "Any number of persons",
    summary:
      "Mughal Delhi and Agra, and the Deccan sultanate cities of Hyderabad, the Taj Mahal is only the beginning.",
    overview: [
      "Mughal India produced some of the finest architecture in the Islamic world, and three of its great centres sit within easy reach of one another. Delhi has the Jama Masjid, Humayun's tomb and the Qutb complex; Agra has the Taj Mahal and the fort; Fatehpur Sikri sits between them.",
      "Hyderabad is the part most itineraries omit and the part we would argue hardest for. The Charminar, the Mecca Masjid and the Qutb Shahi tombs belong to a separate Deccan tradition, and the city's food is worth the trip on its own.",
      "Halal food is easy throughout this routing, and we use guides who know the Islamic history rather than the general tourist script.",
    ],
    heroImage: {
      src: "/images/destinations/india-taj-mahal.webp",
      alt: "The Taj Mahal at Agra reflected in the watercourse",
    },
    highlights: [
      "Jama Masjid, Delhi",
      "Humayun's Tomb",
      "Qutb Minar",
      "Taj Mahal",
      "Agra Fort",
      "Fatehpur Sikri",
      "Charminar",
      "Mecca Masjid",
      "Qutb Shahi Tombs",
      "Golconda Fort",
    ],
    itineraryIsPlaceholder: true,
    itinerary: [
      {
        day: 1,
        title: "Depart North America",
        description: "Overnight flight to Delhi.",
      },
      {
        day: 2,
        title: "Arrive Delhi",
        description: "Met on arrival and transferred to the hotel.",
        overnight: "Delhi",
      },
      {
        day: 3,
        title: "Old Delhi",
        description: "The Jama Masjid, the Red Fort and Chandni Chowk.",
        meals: "Breakfast & dinner",
        overnight: "Delhi",
      },
      {
        day: 4,
        title: "New Delhi",
        description: "Humayun's tomb, the Qutb complex and Nizamuddin.",
        meals: "Breakfast & dinner",
        overnight: "Delhi",
      },
      {
        day: 5,
        title: "Delhi, Agra",
        description: "South to Agra, with the fort in the afternoon.",
        meals: "Breakfast & dinner",
        overnight: "Agra",
      },
      {
        day: 6,
        title: "Taj Mahal",
        description: "Sunrise at the Taj Mahal, then Fatehpur Sikri.",
        meals: "Breakfast & dinner",
        overnight: "Agra",
      },
      {
        day: 7,
        title: "Agra, Hyderabad",
        description: "Return to Delhi and fly south to Hyderabad.",
        meals: "Breakfast & dinner",
        overnight: "Hyderabad",
      },
      {
        day: 8,
        title: "Hyderabad",
        description: "The Charminar, the Mecca Masjid and the bazaars around them.",
        meals: "Breakfast & dinner",
        overnight: "Hyderabad",
      },
      {
        day: 9,
        title: "Hyderabad",
        description: "Golconda Fort and the Qutb Shahi tombs.",
        meals: "Breakfast & dinner",
        overnight: "Hyderabad",
      },
      {
        day: 10,
        title: "Departure",
        description: "Transfer to Hyderabad airport.",
        meals: "Breakfast",
      },
    ],
    included: [
      "All airport transfers and touring in private air-conditioned vehicles",
      "8 nights in 4★ hotels, double or twin sharing",
      "Daily breakfast and dinner",
      "Domestic flight Delhi, Hyderabad",
      "English-speaking Muslim guide throughout",
      "All entrance fees listed in the itinerary",
    ],
    notIncluded: [
      "International airfare, we are glad to arrange this separately",
      "Indian visa fees",
      "Lunches",
      "Travel insurance",
      "Personal expenses",
      "Tips for the guide and driver",
    ],
    pricing: {
      note: "Private tours are quoted to your dates and group size. Tell us when you would like to travel and how many are coming, and we will send a full costing.",
    },
  },
];

/* ------------------------------------------------------------------ */
/* Helpers                                                             */
/* ------------------------------------------------------------------ */

export function getTourBySlug(slug: string): Tour | undefined {
  return tours.find((t) => t.slug === slug);
}

/**
 * Tours shown on the homepage rail.
 *
 * Departure order, except that tours still using generated placeholder artwork
 * are held back, so the rail opens on real photography rather than on a row of
 * "photograph needed" cards. Once every tour has a real photo and the
 * `heroImageIsPlaceholder` flags are gone, this becomes plain departure order.
 */
export function getFeaturedTours(): Tour[] {
  return tours
    .filter((t) => t.featured)
    .sort((a, b) => {
      const aPlaceholder = a.heroImageIsPlaceholder ? 1 : 0;
      const bPlaceholder = b.heroImageIsPlaceholder ? 1 : 0;
      if (aPlaceholder !== bPlaceholder) return aPlaceholder - bPlaceholder;
      return byDeparture(a, b);
    });
}

/** Dated departures first (soonest to latest), then any-time private tours. */
export function byDeparture(a: Tour, b: Tour): number {
  if (a.startDate && b.startDate) return a.startDate.localeCompare(b.startDate);
  if (a.startDate) return -1;
  if (b.startDate) return 1;
  return a.name.localeCompare(b.name);
}

export function getSortedTours(): Tour[] {
  return [...tours].sort(byDeparture);
}

/** Three others in the same region where possible, topped up from the rest. */
export function getRelatedTours(slug: string, limit = 3): Tour[] {
  const current = getTourBySlug(slug);
  if (!current) return [];
  const others = tours.filter((t) => t.slug !== slug);
  const sameRegion = others.filter((t) => t.region === current.region);
  const rest = others.filter((t) => t.region !== current.region);
  return [...sameRegion, ...rest].slice(0, limit);
}

export const regions = [
  "Middle East",
  "Europe",
  "Asia",
  "Africa",
  "Central Asia",
  "Oceania",
] as const;

export const monthNames = [
  "January",
  "February",
  "March",
  "April",
  "May",
  "June",
  "July",
  "August",
  "September",
  "October",
  "November",
  "December",
] as const;

/** Month index (0-11) of a tour's departure, or null for any-time tours. */
export function tourMonth(tour: Tour): number | null {
  if (!tour.startDate) return null;
  return Number(tour.startDate.slice(5, 7)) - 1;
}
