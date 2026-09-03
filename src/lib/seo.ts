import type { Metadata } from "next";
import { siteConfig } from "@/data/siteConfig";

/**
 * Builds page metadata with the canonical URL, Open Graph and Twitter cards
 * filled in consistently. Every page should go through this.
 */
export function buildMetadata({
  title,
  description,
  path,
  image,
  noIndex = false,
}: {
  title: string;
  description: string;
  /** Route path beginning with a slash, e.g. "/tours/egypt". */
  path: string;
  /** Absolute or root-relative image path. Defaults to the site card. */
  image?: string;
  noIndex?: boolean;
}): Metadata {
  const url = `${siteConfig.url}${path === "/" ? "" : path}`;
  const ogImage = image ?? "/images/destinations/jerusalem-dome-of-the-rock.webp";

  return {
    title,
    description,
    alternates: { canonical: url },
    openGraph: {
      title,
      description,
      url,
      siteName: siteConfig.name,
      type: "website",
      locale: "en_US",
      images: [{ url: ogImage, width: 1200, height: 630, alt: title }],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [ogImage],
    },
    ...(noIndex && { robots: { index: false, follow: false } }),
  };
}
