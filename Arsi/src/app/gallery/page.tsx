import type { Metadata } from "next";
import { PageHero } from "@/components/sections/PageHero";
import { GalleryGrid } from "@/components/gallery/GalleryGrid";
import { EnquiryCta } from "@/components/sections/EnquiryCta";
import { JsonLd } from "@/components/JsonLd";
import { breadcrumbSchema } from "@/lib/schema";
import { buildMetadata } from "@/lib/seo";
import { galleryImages, getGalleryDestinations } from "@/data/gallery";

export const metadata: Metadata = buildMetadata({
  title: "Photo Gallery",
  description:
    "Photographs from our halal tours, Al-Aqsa and the Dome of the Rock, Petra, the Mezquita of Cordoba, Samarkand, the Giza plateau and more.",
  path: "/gallery",
});

export default function GalleryPage() {
  return (
    <>
      <JsonLd
        data={breadcrumbSchema([
          { name: "Home", path: "/" },
          { name: "Gallery", path: "/gallery" },
        ])}
      />

      <PageHero
        title="Photo gallery"
        breadcrumbs={[{ label: "Home", href: "/" }, { label: "Gallery" }]}
        intro={
          <p>
            Places we travel to, and places we return to. Select a photograph to view it
            larger.
          </p>
        }
      />

      <section className="bg-cream-50 py-14 lg:py-20">
        <div className="container-page">
          <GalleryGrid images={galleryImages} destinations={getGalleryDestinations()} />
        </div>
      </section>

      <EnquiryCta />
    </>
  );
}
