import { siteConfig } from "@/data/siteConfig";
import type { Faq, Tour } from "@/data/types";

/**
 * JSON-LD builders.
 *
 * This is the structured description of the business that search engines read.
 * It must stay factually identical to what is shown on the page.
 */

export function travelAgencySchema() {
  const { contact } = siteConfig;
  return {
    "@context": "https://schema.org",
    "@type": "TravelAgency",
    "@id": `${siteConfig.url}/#organization`,
    name: siteConfig.name,
    legalName: siteConfig.legalName,
    description: siteConfig.description,
    url: siteConfig.url,
    logo: `${siteConfig.url}/images/brand/logo.webp`,
    image: `${siteConfig.url}/images/destinations/jerusalem-dome-of-the-rock.webp`,
    telephone: contact.phoneRaw,
    email: contact.email,
    address: {
      "@type": "PostalAddress",
      streetAddress: contact.address.street,
      addressLocality: contact.address.city,
      addressRegion: contact.address.region,
      postalCode: contact.address.postalCode,
      addressCountry: "US",
    },
    areaServed: [
      { "@type": "Country", name: "United States" },
      { "@type": "Country", name: "Canada" },
    ],
    knowsLanguage: ["en"],
    slogan: siteConfig.taglines.primary, // Including the Google Business Profile here is what lets search engines
    // tie this website to that listing.
    sameAs: [...Object.values(siteConfig.social), siteConfig.googleBusiness.url],
    hasMap: siteConfig.googleBusiness.url,
  };
}

export function touristTripSchema(tour: Tour) {
  return {
    "@context": "https://schema.org",
    "@type": "TouristTrip",
    name: tour.name,
    description: tour.summary,
    url: `${siteConfig.url}/tours/${tour.slug}`,
    image: `${siteConfig.url}${tour.heroImage.src}`,
    touristType: "Muslim travellers from North America",
    provider: { "@id": `${siteConfig.url}/#organization` },
    itinerary: {
      "@type": "ItemList",
      numberOfItems: tour.itinerary.length,
      itemListElement: tour.itinerary.map((day, i) => ({
        "@type": "ListItem",
        position: i + 1,
        item: {
          "@type": "TouristAttraction",
          name: day.title,
          description: day.description,
        },
      })),
    },
    ...(tour.pricing.perPersonUSD && {
      offers: {
        "@type": "Offer",
        price: tour.pricing.perPersonUSD,
        priceCurrency: "USD",
        availability: "https://schema.org/InStock",
        url: `${siteConfig.url}/tours/${tour.slug}`,
        description: "Per person sharing a double or twin room",
      },
    }),
    ...(tour.startDate && {
      subjectOf: {
        "@type": "Event",
        name: tour.name,
        startDate: tour.startDate,
        ...(tour.endDate && { endDate: tour.endDate }),
      },
    }),
  };
}

export function faqPageSchema(faqs: Faq[]) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((f) => ({
      "@type": "Question",
      name: f.question,
      acceptedAnswer: { "@type": "Answer", text: f.answer },
    })),
  };
}

export function breadcrumbSchema(crumbs: Array<{ name: string; path: string }>) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: crumbs.map((c, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: c.name,
      item: `${siteConfig.url}${c.path === "/" ? "" : c.path}`,
    })),
  };
}
