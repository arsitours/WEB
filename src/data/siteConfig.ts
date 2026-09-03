/**
 * Single source of truth for business details.
 *
 * CLIENT: if a phone number, email or address ever changes, change it HERE and
 * it updates everywhere on the site, header, footer, contact page, WhatsApp
 * buttons, and the data search engines read.
 */

export const siteConfig = {
  name: "ARS I-Tours",
  legalName: "ARS Islamic Tours",
  description:
    "Halal group and private tours to Islamic heritage sites around the world, and complete private Umrah packages. Small groups, 4★ and 5★ hotels, halal meals throughout.",

  /** No trailing slash. Used for canonicals, sitemap and Open Graph. */
  url: "https://www.arsitours.com",
  taglines: {
    primary: "Reliability you can count on",
    secondary: "Best value for your money",
  },
  flourish: {
    // The italic display cut is reserved for these two lines only.
    general: "Let us make your next journey… a memorable experience!",
    umrah: "Let us handle the details, so you can focus on your Ibadah.",
  },
  contact: {
    person: "Abdul Rub Syed (Shameem)",

    /** E.164, for tel: and wa.me links. Never displayed. */
    phoneRaw: "+18475141744",

    /** Display format. */
    phone: "+1 (847) 514-1744",

    email: "info@arsitours.com",
    emailSecondary: "saba.arsitours@gmail.com",

    address: {
      street: "6645 Majestic Way",
      city: "Carpentersville",
      region: "IL",
      postalCode: "60110",
      country: "USA",

      /** One-line form for compact places. */
      inline: "6645 Majestic Way, Carpentersville, IL 60110, USA",
    },
  },
  social: {
    facebook: "https://www.facebook.com/arsitours",
    instagram: "https://www.instagram.com/arsitours",
    youtube: "https://www.youtube.com/@arsitours",
  },

  /**
   * Google Business Profile.
   *
   * `url` is the share link, used for the "Find us on Google" action and listed
   * in the site's structured data so search engines can tie this website to the
   * business listing.
   *
   * CLIENT: `reviewCount` and `rating` are commented out on purpose, because we
   * have not verified them. Fill them in with the real figures from your Google
   * profile and they will appear on the contact page; leave them out and the
   * page simply shows the link without any claim about ratings.
   */
  googleBusiness: {
    url: "https://share.google/eX5lZCIo2HFald2xW",
    // rating: 5.0,
    // reviewCount: 0,
  },

  /**
   * Travel Guard purchase link. Opens their own site with our agency code
   * already filled in, so a policy is associated with the booking.
   */
  travelGuard:
    "https://partners.travelguard.com/buy?pcode=&ta_arc=334222&agencyemail=info%40arsitours.com&ta_initials=ARS",

  /** Credit line for whoever built the site, shown small in the footer. */
  webServices: {
    email: "techside94@gmail.com",
    line: "Need a website like this one?",
  },
} as const;

/** wa.me link with an optional pre-filled first message. */
export function whatsappLink(message?: string): string {
  const number = siteConfig.contact.phoneRaw.replace(/\D/g, "");
  return message
    ? `https://wa.me/${number}?text=${encodeURIComponent(message)}`
    : `https://wa.me/${number}`;
}

/** Travel Guard purchase link, exported for convenience. */
export const travelGuardUrl = siteConfig.travelGuard;

export const telLink = `tel:${siteConfig.contact.phoneRaw}`;
export const mailtoLink = `mailto:${siteConfig.contact.email}`;

/** Primary navigation, used by the header and the mobile menu. */
export const mainNav = [
  { label: "Tours", href: "/tours" },
  { label: "Private Umrah", href: "/umrah" },
  { label: "Group Tours", href: "/group-tours" },
  { label: "Private Tours", href: "/private-tours" },
  { label: "Gallery", href: "/gallery" },
  { label: "Travel Guard", href: "/travel-guard" },
  { label: "About", href: "/about" },
] as const;

/** Secondary links, footer only. */
export const footerNav = {
  explore: [
    { label: "All Tours", href: "/tours" },
    { label: "Private Umrah", href: "/umrah" },
    { label: "Group Tours", href: "/group-tours" },
    { label: "Private & Custom Tours", href: "/private-tours" },
    { label: "Photo Gallery", href: "/gallery" },
    { label: "Travel Guard Insurance", href: "/travel-guard" },
  ],
  company: [
    { label: "About Us", href: "/about" },
    { label: "More Than Just Tours", href: "/services" },
    { label: "Brochures", href: "/brochures" },
    { label: "FAQ", href: "/faq" },
    { label: "Contact", href: "/contact" },
  ],
  legal: [
    { label: "Privacy Policy", href: "/privacy-policy" },
    { label: "Terms & Conditions", href: "/terms-conditions" },
  ],
} as const;
