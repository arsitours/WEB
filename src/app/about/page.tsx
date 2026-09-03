import type { Metadata } from "next";
import Image from "next/image";
import { PageHero } from "@/components/sections/PageHero";
import { InquiryCta } from "@/components/sections/InquiryCta";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Testimonials } from "@/components/sections/Testimonials";
import { JsonLd } from "@/components/JsonLd";
import { breadcrumbSchema } from "@/lib/schema";
import { buildMetadata } from "@/lib/seo";
import { siteConfig } from "@/data/siteConfig";

export const metadata: Metadata = buildMetadata({
  title: "About Us",
  description:
    "ARS I-Tours was founded so Muslim travellers from North America could explore the world's Islamic heritage safely and cost-effectively. Twenty-five years of travel and hospitality experience behind every departure.",
  path: "/about",
});

const values = [
  {
    title: "Halal without compromise",
    body: "Every included meal is halal and prayer is planned into the day rather than fitted around it. This is the reason the company exists, not a feature added afterwards.",
  },
  {
    title: "Small groups",
    body: "Ten to twenty guests. Large enough to keep a tour affordable, small enough that the guide knows everyone by name and the group eats together.",
  },
  {
    title: "Honest pricing",
    body: "What is included is listed on every tour page, and so is what is not. We would rather tell you about the tipping and the visa fees now than have you discover them at the airport.",
  },
  {
    title: "Straight answers",
    body: "If a tour involves demanding walking, or a destination is not right for your family, we will say so. A disappointed traveller helps nobody.",
  },
];

export default function AboutPage() {
  return (
    <>
      <JsonLd
        data={breadcrumbSchema([
          { name: "Home", path: "/" },
          { name: "About", path: "/about" },
        ])}
      />

      <PageHero
        title="About ARS I-Tours"
        breadcrumbs={[{ label: "Home", href: "/" }, { label: "About" }]}
        image={{
          src: "/images/destinations/uzbekistan-samarkand.webp",
          alt: "The Bibi-Khanym Mosque in Samarkand, Uzbekistan",
        }}
      />

      {/* Story */}
      <section className="bg-cream-50 py-20 lg:py-28">
        <div className="container-page">
          <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
            <div className="lg:col-span-7">
              <SectionHeading title="Why the company exists" as="h2" />
              <div className="measure mt-6 space-y-5 text-lg text-ink-600">
                <p>
                  ARS I-Tours was started for a straightforward reason: Muslim families
                  in North America wanted to see the world&rsquo;s Islamic heritage, and
                  the tours available to them were either not halal, not well organised,
                  or not affordable.
                </p>
                <p>
                  Our founder spent more than twenty-five years with a leading global
                  travel and hospitality company before starting this one. That
                  experience is what makes the difference on the ground, in knowing
                  which hotel is genuinely a five-minute walk from the Haram rather than
                  advertised as one, and in knowing who to call when a flight is
                  cancelled at midnight.
                </p>
                <p>
                  We operate out of Illinois and serve travellers across the United
                  States and Canada. Our groups run at ten to twenty guests, with
                  itineraries paced so that older travellers can keep up and families
                  are not exhausted by day four.
                </p>
                <p>
                  Every tour is built around the same question: would we be happy
                  sending our own parents on this? If the answer is no, we change the
                  tour.
                </p>
              </div>
            </div>

            <aside className="lg:col-span-4 lg:col-start-9">
              <div className="rounded-xl border border-navy-900/12 bg-white p-7">
                <span
                  aria-hidden="true"
                  className="mb-5 block h-0.5 w-10 bg-gold-500"
                />
                <h2 className="text-xl">How we design a tour</h2>
                <ul className="mt-5 space-y-4 text-sm text-ink-600">
                  <li>
                    We start from the religious and historical sites that make a
                    destination worth the journey, not from the cheapest routing.
                  </li>
                  <li>
                    We plan driving around prayer times, then check the plan again
                    against the season&rsquo;s daylight.
                  </li>
                  <li>Hotels are chosen for location first and facilities second.</li>
                  <li>
                    Every included meal is arranged with a halal restaurant in advance.
                  </li>
                  <li>
                    We build in free days, because a holiday should also be a rest.
                  </li>
                </ul>
              </div>
            </aside>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="bg-cream-100 py-20 lg:py-28">
        <div className="container-page">
          <SectionHeading title="What we hold to" className="max-w-2xl" as="h2" />
          <ul className="mt-12 grid gap-x-12 gap-y-10 lg:grid-cols-2">
            {values.map((value) => (
              <li key={value.title} className="border-t border-navy-900/12 pt-6">
                <h3 className="text-xl">{value.title}</h3>
                <p className="measure mt-3 text-ink-600">{value.body}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Signed note */}
      <section className="bg-navy-900 py-20 lg:py-28">
        <div className="container-page">
          <div className="grid gap-10 lg:grid-cols-12 lg:gap-16">
            {/*
              PHOTO SLOT, portrait of Abdul Rub Syed.
              Drop a file at /public/images/brand/abdul-rub-syed.jpg (square, minimum 800×800) and this panel picks it up automatically.
            */}
            <div className="lg:col-span-3">
              <div className="relative aspect-square w-40 overflow-hidden rounded-xl border border-white/15 bg-navy-800 lg:w-full">
                <Image
                  src="/images/brand/logo.webp"
                  alt=""
                  fill
                  sizes="(min-width: 1024px) 22vw, 10rem"
                  className="object-contain p-4 opacity-60"
                />
              </div>
            </div>

            <div className="lg:col-span-8 lg:col-start-5">
              <span aria-hidden="true" className="mb-6 block h-0.5 w-12 bg-gold-400" />
              <blockquote>
                <p className="font-display text-2xl leading-snug text-white sm:text-3xl">
                  Our intention is to share our experience and knowledge with others. If
                  we can make one journey easier for one family, the work has been worth
                  doing.
                </p>
              </blockquote>
              <p className="mt-7 text-white">{siteConfig.contact.person}</p>
              <p className="text-sm text-white/60">Founder, {siteConfig.legalName}</p>
              <p className="flourish mt-8 text-2xl text-gold-300">
                {siteConfig.flourish.general}
              </p>
            </div>
          </div>
        </div>
      </section>

      <Testimonials />

      <InquiryCta />
    </>
  );
}
