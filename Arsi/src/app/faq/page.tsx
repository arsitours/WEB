import type { Metadata } from "next";
import { PageHero } from "@/components/sections/PageHero";
import { Accordion } from "@/components/ui/Accordion";
import { EnquiryCta } from "@/components/sections/EnquiryCta";
import { JsonLd } from "@/components/JsonLd";
import { breadcrumbSchema, faqPageSchema } from "@/lib/schema";
import { buildMetadata } from "@/lib/seo";
import { faqGroups, getAllFaqs } from "@/data/faqs";

export const metadata: Metadata = buildMetadata({
  title: "Frequently Asked Questions",
  description:
    "Answers on booking and registration, halal and religious arrangements, visas and passports, payments and pricing, what happens on tour, and private Umrah.",
  path: "/faq",
});

export default function FaqPage() {
  return (
    <>
      <JsonLd data={faqPageSchema(getAllFaqs())} />
      <JsonLd
        data={breadcrumbSchema([
          { name: "Home", path: "/" },
          { name: "FAQ", path: "/faq" },
        ])}
      />

      <PageHero
        title="Frequently asked questions"
        breadcrumbs={[{ label: "Home", href: "/" }, { label: "FAQ" }]}
        intro={
          <p>
            If your question is not answered here, please just ask, we would rather have
            the conversation before you book than after.
          </p>
        }
      />

      <section className="bg-cream-50 py-14 lg:py-20">
        <div className="container-page">
          <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
            {/* Section index */}
            <nav aria-label="Question categories" className="lg:col-span-3">
              <div className="lg:sticky lg:top-28">
                <h2 className="text-lg">On this page</h2>
                <span
                  aria-hidden="true"
                  className="mt-3 mb-4 block h-px w-10 bg-gold-500"
                />
                <ul className="space-y-0.5">
                  {faqGroups.map((group) => (
                    <li key={group.id}>
                      <a
                        href={`#${group.id}`}
                        className="link-wipe inline-block py-2 text-sm text-ink-600 hover:text-navy-900"
                      >
                        {group.title}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            </nav>

            <div className="lg:col-span-8 lg:col-start-5">
              {faqGroups.map((group) => (
                <section
                  key={group.id}
                  id={group.id}
                  className="mb-14 scroll-mt-28 last:mb-0"
                >
                  <h2 className="text-2xl sm:text-3xl">{group.title}</h2>
                  <span
                    aria-hidden="true"
                    className="mt-4 mb-6 block h-0.5 w-12 bg-gold-500"
                  />
                  <Accordion items={group.items} />
                </section>
              ))}
            </div>
          </div>
        </div>
      </section>

      <EnquiryCta
        title="Still have a question?"
        intro="Ask us directly. We answer every enquiry personally, and we will give you a straight answer even when it is not the one that sells a tour."
      />
    </>
  );
}
