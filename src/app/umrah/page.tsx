import type { Metadata } from "next";
import Image from "next/image";

import { UmrahInquiryForm } from "@/components/forms/UmrahInquiryForm";
import { Button } from "@/components/ui/Button";
import { JsonLd } from "@/components/JsonLd";
import { PlaneIcon, WhatsAppIcon } from "@/components/ui/Icons";
import { breadcrumbSchema } from "@/lib/schema";
import { buildMetadata } from "@/lib/seo";
import { umrah } from "@/data/umrah";
import { siteConfig, whatsappLink } from "@/data/siteConfig";

export const metadata: Metadata = buildMetadata({
  title: "Complete Private Umrah Package",
  description:
    "A complete private Umrah package, any time of year and for any number of people. Private transfers, hotels a 2 to 5 minute walk from the Haramain in Makkah and Madinah, ziyarat in both cities, and 24/7 support throughout your stay.",
  path: "/umrah",
  image: "/images/umrah/makkah.webp",
});

/**
 * The Umrah page does not reuse the tour template.
 *
 * It is deliberately the calmest page on the site: more space, less motion, * softer imagery and minimal gold. There is no urgency language anywhere on it, * and there should not be.
 */
export default function UmrahPage() {
  return (
    <>
      <JsonLd
        data={breadcrumbSchema([
          { name: "Home", path: "/" },
          { name: "Private Umrah", path: "/umrah" },
        ])}
      />

      {/* Hero, quieter than the homepage, with a softer scrim */}
      <section className="relative isolate flex min-h-[70svh] items-end overflow-hidden bg-navy-950">
        <Image
          src="/images/umrah/makkah.webp"
          alt="The Kaaba in Masjid al-Haram, Makkah"
          fill
          priority
          sizes="100vw"
          className="-z-10 object-cover"
        />
        <div className="scrim-navy absolute inset-0 -z-10" />

        <div className="container-page w-full pb-16 pt-32 lg:pb-24">
          <span aria-hidden="true" className="mb-6 block h-0.5 w-12 bg-gold-400" />
          <h1 className="max-w-3xl text-4xl text-white sm:text-5xl">{umrah.title}</h1>
          <p className="mt-5 text-lg text-gold-200">{umrah.availability}</p>
          <p className="measure mt-4 text-lg text-white/80">{umrah.lead}</p>
        </div>
      </section>

      {/* Introduction */}
      <section className="bg-cream-50 py-20 lg:py-28">
        <div className="container-page">
          <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
            <div className="lg:col-span-7">
              <div className="measure space-y-6 text-lg text-ink-600">
                {umrah.intro.map((para) => (
                  <p key={para.slice(0, 40)}>{para}</p>
                ))}
              </div>
            </div>

            {/* Intention statement */}
            <aside className="lg:col-span-4 lg:col-start-9">
              <blockquote className="border-l-2 border-gold-500 pl-6">
                <p className="font-display text-2xl leading-snug text-navy-900">
                  {umrah.intention}
                </p>
              </blockquote>
            </aside>
          </div>
        </div>
      </section>

      {/* What the package includes */}
      <section className="bg-white py-20 lg:py-28">
        <div className="container-page">
          <span aria-hidden="true" className="mb-6 block h-0.5 w-12 bg-gold-500" />
          <h2 className="text-3xl sm:text-4xl">What the package includes</h2>
          <p className="measure mt-5 text-lg text-ink-600">
            From the moment you land until the moment you fly home, every arrangement on
            the ground is ours to handle.
          </p>

          <ul className="mt-12 grid gap-x-12 gap-y-8 lg:grid-cols-2">
            {umrah.includes.map((item) => (
              <li key={item.title} className="border-t border-navy-900/12 pt-6">
                <h3 className="text-xl">{item.title}</h3>
                <p className="mt-2 text-ink-600">{item.detail}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Makkah and Madinah */}
      <section className="bg-cream-100 py-20 lg:py-28">
        <div className="container-page">
          <span aria-hidden="true" className="mb-6 block h-0.5 w-12 bg-gold-500" />
          <h2 className="text-3xl sm:text-4xl">Makkah and Madinah</h2>
          <p className="measure mt-5 text-lg text-ink-600">
            How far the hotel is from the Haram matters more than almost anything else
            in the booking. We choose ours accordingly.
          </p>

          <div className="mt-12 grid gap-8 lg:grid-cols-2 lg:gap-12">
            {umrah.cities.map((city) => (
              <article key={city.name}>
                <div className="relative aspect-[4/3] overflow-hidden rounded-xl bg-navy-900">
                  <Image
                    src={city.image.src}
                    alt={city.image.alt}
                    fill
                    sizes="(min-width: 1024px) 46vw, 92vw"
                    className="object-cover"
                  />
                </div>
                <div className="mt-6">
                  <h3 className="text-2xl">{city.name}</h3>
                  <p className="mt-2 font-medium text-gold-700">{city.distance}</p>
                  <p className="measure mt-3 text-ink-600">{city.description}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Why choose us */}
      <section className="bg-navy-900 py-20 lg:py-28">
        <div className="container-page">
          <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
            <div className="lg:col-span-5">
              <span aria-hidden="true" className="mb-6 block h-0.5 w-12 bg-gold-400" />
              <h2 className="text-3xl text-white sm:text-4xl">
                Why choose ARS I-Tours
              </h2>
              <p className="measure mt-5 text-white/75">
                We have made these arrangements many times. The value of that shows in
                the details rather than in the brochure.
              </p>
            </div>

            <ul className="lg:col-span-6 lg:col-start-7">
              {umrah.whyUs.map((reason) => (
                <li
                  key={reason}
                  className="flex gap-5 border-t border-white/12 py-5 first:border-t-0 first:pt-0"
                >
                  <span
                    aria-hidden="true"
                    className="mt-3.5 block h-px w-6 shrink-0 bg-gold-400"
                  />
                  <span className="text-lg text-white/90">{reason}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* Flights */}
      <section className="bg-cream-50 py-16 lg:py-20">
        <div className="container-page">
          <div className="flex flex-col gap-6 rounded-xl border border-navy-900/12 bg-white p-8 sm:flex-row sm:items-center sm:justify-between sm:p-10">
            <div className="flex gap-5">
              <PlaneIcon className="size-8 shrink-0 text-gold-600" />
              <div>
                <h2 className="text-2xl">International air tickets</h2>
                <p className="measure mt-2 text-ink-600">{umrah.flights}</p>
              </div>
            </div>
            <Button
              href={whatsappLink(
                "Assalamu alaikum, I would like to ask about a private Umrah package including flights.",
              )}
              variant="whatsapp"
              className="shrink-0"
            >
              <WhatsAppIcon className="size-5" />
              Ask about flights
            </Button>
          </div>
        </div>
      </section>

      {/* Closing line */}
      <section className="bg-cream-50 pb-20 lg:pb-28">
        <div className="container-page">
          <p className="flourish measure mx-auto text-center text-3xl text-navy-900 sm:text-4xl">
            {umrah.closing}
          </p>
        </div>
      </section>

      {/* Inquiry */}
      <section className="bg-white py-20 lg:py-28" id="inquire">
        <div className="container-page">
          <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
            <div className="lg:col-span-4">
              <span aria-hidden="true" className="mb-6 block h-0.5 w-12 bg-gold-500" />
              <h2 className="text-3xl sm:text-4xl">Inquire about Umrah</h2>
              <p className="measure mt-5 text-ink-600">
                Tell us roughly when you would like to travel and how many are coming.
                We will come back with hotel options and a full costing.
              </p>
              <p className="mt-8 text-sm text-ink-500">
                You will be speaking with {siteConfig.contact.person}.
              </p>
              <Button
                href={whatsappLink(
                  "Assalamu alaikum, I would like to ask about your private Umrah package.",
                )}
                variant="whatsapp"
                className="mt-5"
              >
                <WhatsAppIcon className="size-5" />
                Or message us on WhatsApp
              </Button>
            </div>

            <div className="lg:col-span-7 lg:col-start-6">
              <UmrahInquiryForm />
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
