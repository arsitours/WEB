import type { Metadata } from "next";
import Link from "next/link";
import { PageHero } from "@/components/sections/PageHero";
import { buildMetadata } from "@/lib/seo";
import { siteConfig } from "@/data/siteConfig";

export const metadata: Metadata = buildMetadata({
  title: "Privacy Policy",
  description:
    "How ARS I-Tours collects, uses and protects the personal information you give us when you enquire about a tour.",
  path: "/privacy-policy",
});

/**
 * NOTE FOR THE CLIENT
 * This is a plain-language starting point that reflects how the website
 * actually works. Please have it reviewed by your attorney before launch, and
 * update it if you later add analytics, advertising pixels or a newsletter.
 */
export default function PrivacyPolicyPage() {
  return (
    <>
      <PageHero
        title="Privacy policy"
        breadcrumbs={[{ label: "Home", href: "/" }, { label: "Privacy Policy" }]}
      />

      <section className="bg-cream-50 py-16 lg:py-24">
        <div className="container-page">
          <div className="measure space-y-8 text-ink-600">
            <p className="text-sm text-ink-500">Last updated: 1 September 2026</p>

            <Prose title="Who we are">
              <p>
                {siteConfig.legalName} (&ldquo;{siteConfig.name}&rdquo;,
                &ldquo;we&rdquo;, &ldquo;us&rdquo;) is a travel agency based at{" "}
                {siteConfig.contact.address.inline}. You can reach us at{" "}
                <a
                  href={`mailto:${siteConfig.contact.email}`}
                  className="link-wipe text-navy-900"
                >
                  {siteConfig.contact.email}
                </a>{" "}
                or on {siteConfig.contact.phone}.
              </p>
            </Prose>

            <Prose title="What we collect">
              <p>
                We collect only what you choose to send us through an enquiry form on
                this website: your name, your email address, your phone number if you
                provide one, the tour you are interested in, and the content of your
                message.
              </p>
              <p>
                If you go on to book a tour we will additionally need the information
                required to make the travel arrangements, such as your passport details.
                That is collected by email or message rather than through this website.
              </p>
            </Prose>

            <Prose title="Why we collect it">
              <p>
                To answer your enquiry and, if you book, to make your travel
                arrangements. That is the only reason.
              </p>
            </Prose>

            <Prose title="Who we share it with">
              <p>
                We share your details with the hotels, airlines, ground operators and
                guides needed to deliver the tour you have booked, and with nobody else.
              </p>
              <p>
                <strong className="text-navy-900">
                  We never sell, rent or trade your personal information.
                </strong>
              </p>
            </Prose>

            <Prose title="Cookies and tracking">
              <p>
                This website does not use advertising cookies and does not track you
                across other websites. The embedded map on our contact page is provided
                by Google and may set its own cookies when it loads.
              </p>
            </Prose>

            <Prose title="How long we keep it">
              <p>
                Enquiries that do not lead to a booking are kept for up to two years, in
                case you come back to us. Booking records are kept for as long as we are
                required to for tax and accounting purposes.
              </p>
            </Prose>

            <Prose title="Your rights">
              <p>
                You can ask us at any time for a copy of what we hold about you, ask us
                to correct it, or ask us to delete it. Email{" "}
                <a
                  href={`mailto:${siteConfig.contact.email}`}
                  className="link-wipe text-navy-900"
                >
                  {siteConfig.contact.email}
                </a>{" "}
                and we will action it.
              </p>
            </Prose>

            <Prose title="Changes to this policy">
              <p>
                If we change how we handle your information we will update this page and
                change the date at the top.
              </p>
              <p>
                Questions about any of this?{" "}
                <Link href="/contact" className="link-wipe text-navy-900">
                  Get in touch
                </Link>
                .
              </p>
            </Prose>
          </div>
        </div>
      </section>
    </>
  );
}

function Prose({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <section>
      <h2 className="text-2xl">{title}</h2>
      <div className="mt-3 space-y-3">{children}</div>
    </section>
  );
}
