import type { Metadata } from "next";
import Image from "next/image";
import { PageHero } from "@/components/sections/PageHero";
import { InquiryCta } from "@/components/sections/InquiryCta";
import { Button } from "@/components/ui/Button";
import { DownloadIcon, MailIcon, WhatsAppIcon } from "@/components/ui/Icons";
import { JsonLd } from "@/components/JsonLd";
import { breadcrumbSchema } from "@/lib/schema";
import { buildMetadata } from "@/lib/seo";
import { brochures } from "@/data/brochures";
import { siteConfig, whatsappLink } from "@/data/siteConfig";

export const metadata: Metadata = buildMetadata({
  title: "Brochures",
  description:
    "Download printable tour guides for our 2026 departures, full day-by-day itineraries, hotel lists, pricing and travel dates.",
  path: "/brochures",
});

export default function BrochuresPage() {
  return (
    <>
      <JsonLd
        data={breadcrumbSchema([
          { name: "Home", path: "/" },
          { name: "Brochures", path: "/brochures" },
        ])}
      />

      <PageHero
        title="Brochures"
        breadcrumbs={[{ label: "Home", href: "/" }, { label: "Brochures" }]}
        intro={
          <p>
            Printable brochures with the full itinerary, hotels, pricing and dates.
            Guides for tours not listed here are available on request.
          </p>
        }
      />

      <section className="bg-cream-50 py-14 lg:py-20">
        <div className="container-page">
          <ul className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {brochures.map((brochure) => (
              <li key={brochure.slug}>
                <article className="flex h-full flex-col overflow-hidden rounded-lg bg-white shadow-[var(--shadow-card)]">
                  {/* Cover */}
                  <div className="relative aspect-[3/4] overflow-hidden bg-navy-900">
                    {brochure.cover ? (
                      <Image
                        src={brochure.cover}
                        alt={`Cover of the ${brochure.title} tour guide`}
                        fill
                        sizes="(min-width: 1024px) 30vw, (min-width: 640px) 46vw, 90vw"
                        className="object-cover object-top"
                      />
                    ) : (
                      <div className="flex h-full flex-col items-center justify-center p-6 text-center">
                        <span
                          aria-hidden="true"
                          className="mb-4 block h-0.5 w-10 bg-gold-400"
                        />
                        <p className="font-display text-xl text-white">
                          {brochure.title}
                        </p>
                      </div>
                    )}
                  </div>

                  <div className="flex flex-1 flex-col p-6">
                    <h2 className="text-xl">{brochure.title}</h2>
                    <p className="mt-2.5 flex-1 text-sm text-ink-600">
                      {brochure.description}
                    </p>

                    <p className="mt-4 text-sm text-ink-500">
                      {brochure.available
                        ? [
                            brochure.format ?? "PDF",
                            brochure.pageCount ? `${brochure.pageCount} pages` : null,
                            brochure.fileSize,
                          ]
                            .filter(Boolean)
                            .join(", ")
                        : "Not yet published"}
                    </p>

                    <div className="mt-5">
                      {brochure.available ? (
                        <div className="flex gap-3">
                          <Button
                            href={brochure.file}
                            external
                            variant="outline"
                            size="sm"
                            className="flex-1"
                          >
                            View
                          </Button>
                          <Button
                            href={brochure.file}
                            download
                            variant="primary"
                            size="sm"
                            className="flex-1"
                          >
                            <DownloadIcon className="size-4.5" />
                            Download
                          </Button>
                        </div>
                      ) : (
                        <Button
                          href={whatsappLink(
                            `Assalamu alaikum, please could you send me the ${brochure.title} brochure?`,
                          )}
                          variant="outline"
                          size="sm"
                          className="w-full"
                        >
                          <WhatsAppIcon className="size-4.5" />
                          Request by WhatsApp
                        </Button>
                      )}
                    </div>
                  </div>
                </article>
              </li>
            ))}
          </ul>

          {/* Request anything else */}
          <div className="mt-14 rounded-xl border border-navy-900/12 bg-white p-8 sm:p-10">
            <div className="grid gap-6 lg:grid-cols-12 lg:gap-10">
              <div className="lg:col-span-7">
                <span
                  aria-hidden="true"
                  className="mb-5 block h-0.5 w-10 bg-gold-500"
                />
                <h2 className="text-2xl">Looking for a different brochure?</h2>
                <p className="measure mt-3 text-ink-600">
                  Most of our group tours have a brochure available. If the one you want
                  is not here, send us your name and which tour you are interested in,
                  by text or email, and we will send it across.
                </p>
              </div>
              <div className="flex flex-col gap-3 lg:col-span-4 lg:col-start-9 lg:justify-center">
                <Button
                  href={whatsappLink(
                    "Assalamu alaikum, please could you send me a tour brochure? My name is:",
                  )}
                  variant="whatsapp"
                >
                  <WhatsAppIcon className="size-5" />
                  Request by WhatsApp
                </Button>
                <Button
                  href={`mailto:${siteConfig.contact.email}?subject=${encodeURIComponent("Tour brochure request")}`}
                  variant="outline"
                >
                  <MailIcon className="size-5" />
                  Request by email
                </Button>
              </div>
            </div>
          </div>
        </div>
      </section>

      <InquiryCta />
    </>
  );
}
