import type { Metadata } from "next";
import { Hero } from "@/components/sections/Hero";
import { TrustStrip } from "@/components/sections/TrustStrip";
import { Marquee } from "@/components/sections/Marquee";
import { TourRail } from "@/components/sections/TourRail";
import { PinnedGallery } from "@/components/sections/PinnedGallery";
import { Shorts } from "@/components/sections/Shorts";
import { UmrahFeature } from "@/components/sections/UmrahFeature";
import { GroupVsPrivate } from "@/components/sections/GroupVsPrivate";
import { WhyUs } from "@/components/sections/WhyUs";
import { ServicesStrip } from "@/components/sections/ServicesStrip";
import { BrochureStrip } from "@/components/sections/BrochureStrip";
import { Testimonials } from "@/components/sections/Testimonials";
import { InquiryCta } from "@/components/sections/InquiryCta";
import { getFeaturedTours, getSortedTours } from "@/data/tours";
import { buildMetadata } from "@/lib/seo";

export const metadata: Metadata = buildMetadata({
  title: "Halal Tours & Private Umrah Packages",
  description:
    "Small-group and private halal tours to Islamic heritage sites worldwide, and complete private Umrah packages. 4★ and 5★ hotels, halal meals throughout, experienced Muslim tour leaders. Based in Illinois, serving travellers across North America.",
  path: "/",
});

/** The looping keyword strip beneath the trust band. */
const marqueeWords = [
  "Halal tours",
  "Islamic heritage",
  "Private Umrah",
  "Small groups",
  "Al-Aqsa",
  "Andalusia",
  "Samarkand",
  "The Nile",
  "Petra",
  "24/7 support",
] as const;

export default function HomePage() {
  const featured = getFeaturedTours();
  // The gallery rail shows every destination, not only the featured ones.
  const all = getSortedTours();

  return (
    <>
      <Hero />
      <TrustStrip />
      <Marquee items={marqueeWords} />
      <TourRail tours={featured} />
      <UmrahFeature />
      <PinnedGallery tours={all} />
      {/* Video sits with the other visual content, straight after the gallery. */}
      <Shorts />
      <GroupVsPrivate />
      <WhyUs />
      <ServicesStrip />
      <BrochureStrip />
      <Testimonials />
      <InquiryCta />
    </>
  );
}
