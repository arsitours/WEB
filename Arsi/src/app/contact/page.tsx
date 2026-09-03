import type { Metadata } from "next";
import { PageHero } from "@/components/sections/PageHero";
import { EnquiryForm } from "@/components/forms/EnquiryForm";
import { Button } from "@/components/ui/Button";
import {
  GoogleMapPinIcon,
  MailIcon,
  PhoneIcon,
  PinIcon,
  WhatsAppIcon,
} from "@/components/ui/Icons";
import { JsonLd } from "@/components/JsonLd";
import { breadcrumbSchema } from "@/lib/schema";
import { buildMetadata } from "@/lib/seo";
import { mailtoLink, siteConfig, telLink, whatsappLink } from "@/data/siteConfig";

export const metadata: Metadata = buildMetadata({
  title: "Contact Us",
  description:
    "Speak to Abdul Rub Syed at ARS I-Tours. Call or WhatsApp +1 (847) 514-1744, email info@arsitours.com, or send an enquiry, we answer every message personally.",
  path: "/contact",
});

export default function ContactPage() {
  const { contact } = siteConfig;
  const mapQuery = encodeURIComponent(contact.address.inline);

  return (
    <>
      <JsonLd
        data={breadcrumbSchema([
          { name: "Home", path: "/" },
          { name: "Contact", path: "/contact" },
        ])}
      />

      <PageHero
        title="Contact us"
        breadcrumbs={[{ label: "Home", href: "/" }, { label: "Contact" }]}
        intro={
          <p>
            We answer every enquiry personally, usually within one business day. For
            anything urgent, WhatsApp is the fastest way to reach us.
          </p>
        }
      />

      <section className="bg-cream-50 py-16 lg:py-24">
        <div className="container-page">
          <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
            {/* Details */}
            <div className="lg:col-span-5">
              <h2 className="text-2xl">How to reach us</h2>
              <span
                aria-hidden="true"
                className="mt-4 mb-7 block h-0.5 w-12 bg-gold-500"
              />

              <div className="space-y-6">
                <ContactRow
                  icon={<WhatsAppIcon className="size-5 text-gold-600" />}
                  label="Cell & WhatsApp"
                >
                  <a href={telLink} className="link-wipe text-lg text-navy-900">
                    {contact.phone}
                  </a>
                </ContactRow>

                <ContactRow
                  icon={<MailIcon className="size-5 text-gold-600" />}
                  label="Email"
                >
                  <a href={mailtoLink} className="link-wipe block text-navy-900">
                    {contact.email}
                  </a>
                  <a
                    href={`mailto:${contact.emailSecondary}`}
                    className="link-wipe mt-1 block text-sm text-ink-600"
                  >
                    {contact.emailSecondary}
                  </a>
                </ContactRow>

                <ContactRow
                  icon={<PinIcon className="size-5 text-gold-600" />}
                  label="Address"
                >
                  <address className="not-italic text-navy-900">
                    {contact.address.street}
                    <br />
                    {contact.address.city}, {contact.address.region}{" "}
                    {contact.address.postalCode}
                    <br />
                    {contact.address.country}
                  </address>
                  <a
                    href={siteConfig.googleBusiness.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="link-wipe mt-2 inline-flex min-h-11 items-center gap-2 text-sm font-medium text-navy-900"
                  >
                    <GoogleMapPinIcon className="size-4.5 shrink-0" />
                    Open in Google Maps
                  </a>
                </ContactRow>

                <ContactRow
                  icon={<PhoneIcon className="size-5 text-gold-600" />}
                  label="Ask for"
                >
                  <p className="text-navy-900">{contact.person}</p>
                </ContactRow>
              </div>

              <div className="mt-8 flex flex-wrap gap-3">
                <Button
                  href={whatsappLink(
                    `Assalamu alaikum, I found ${siteConfig.name} online and would like to ask about your tours.`,
                  )}
                  variant="whatsapp"
                >
                  <WhatsAppIcon className="size-5" />
                  WhatsApp us
                </Button>
                <Button href={telLink} variant="outline">
                  <PhoneIcon className="size-5" />
                  Call us
                </Button>
              </div>

              <p className="mt-8 rounded-md border border-navy-900/12 bg-white p-5 text-sm text-ink-600">
                Brochures for any of our tours can be sent to you by text message or
                email, just ask, and let us know your name and which tour you are
                interested in.
              </p>
            </div>

            {/* Form */}
            <div className="lg:col-span-6 lg:col-start-7">
              <h2 className="text-2xl">Send an enquiry</h2>
              <span
                aria-hidden="true"
                className="mt-4 mb-7 block h-0.5 w-12 bg-gold-500"
              />
              <EnquiryForm />
            </div>
          </div>
        </div>
      </section>

      {/* Find us on Google */}
      <section className="bg-cream-100 py-14 lg:py-20">
        <div className="container-page">
          <div className="grid gap-8 lg:grid-cols-12 lg:gap-10">
            {/* Google Business Profile */}
            <div className="lg:col-span-4">
              <div className="flex h-full flex-col rounded-xl border border-navy-900/12 bg-white p-6 sm:p-8">
                <GoogleMapPinIcon className="size-9" />
                <h2 className="mt-5 text-2xl">Find us on Google</h2>
                <p className="mt-3 flex-1 text-ink-600">
                  Our Google Business Profile has our location, contact details and
                  reviews from travellers who have been with us. If we have looked after
                  you, a review there genuinely helps other families find us.
                </p>

                <div className="mt-6 flex flex-col gap-3">
                  <Button
                    href={siteConfig.googleBusiness.url}
                    variant="primary"
                    className="w-full"
                  >
                    <GoogleMapPinIcon className="size-5" />
                    View our Google profile
                  </Button>
                  <Button
                    href={`https://www.google.com/maps/dir/?api=1&destination=${mapQuery}`}
                    variant="outline"
                    className="w-full"
                  >
                    Get directions
                  </Button>
                </div>
              </div>
            </div>

            {/* Map, fluid aspect ratio rather than a fixed pixel height, so it
                stays proportionate from 375px up to a wide desktop. */}
            <div className="lg:col-span-8">
              <div className="aspect-[4/3] w-full overflow-hidden rounded-xl border border-navy-900/12 sm:aspect-[16/10] lg:aspect-auto lg:h-full lg:min-h-[26rem]">
                <iframe
                  title={`Map showing ${siteConfig.name} at ${contact.address.inline}`}
                  src={`https://www.google.com/maps?q=${mapQuery}&output=embed`}
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  className="block h-full w-full border-0"
                />
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

function ContactRow({
  icon,
  label,
  children,
}: {
  icon: React.ReactNode;
  label: string;
  children: React.ReactNode;
}) {
  return (
    <div className="flex gap-4">
      <span className="mt-1 shrink-0">{icon}</span>
      <div>
        <p className="text-sm text-ink-500">{label}</p>
        <div className="mt-1">{children}</div>
      </div>
    </div>
  );
}
