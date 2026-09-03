import { InquiryForm } from "@/components/forms/InquiryForm";
import { MailIcon, PhoneIcon, WhatsAppIcon } from "@/components/ui/Icons";
import { mailtoLink, siteConfig, telLink, whatsappLink } from "@/data/siteConfig";

/**
 * The closing conversion band. Every page ends on this, on navy.
 */
export function InquiryCta({
  title = "Tell us where you would like to go",
  intro = "Send us a note and we will come back to you personally, usually within one business day. If you would rather talk it through, WhatsApp is the fastest way to reach us.",
  defaultInterest,
}: {
  title?: string;
  intro?: string;
  defaultInterest?: string;
}) {
  const { contact } = siteConfig;

  return (
    <section className="bg-navy-900 py-20 lg:py-28" id="inquire">
      <div className="container-page">
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-5">
            <span aria-hidden="true" className="mb-6 block h-0.5 w-12 bg-gold-400" />
            <h2 className="text-3xl text-white sm:text-4xl">{title}</h2>
            <p className="measure mt-5 text-white/75">{intro}</p>

            <div className="mt-10 space-y-4">
              <a
                href={whatsappLink(
                  `Assalamu alaikum, I found ${siteConfig.name} online and would like to ask about your tours.`,
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="flex min-h-11 items-center gap-3.5 text-white transition-colors hover:text-gold-300"
              >
                <WhatsAppIcon className="size-5 shrink-0 text-gold-400" />
                <span>
                  <span className="block text-sm text-white/55">WhatsApp</span>
                  <span>{contact.phone}</span>
                </span>
              </a>
              <a
                href={telLink}
                className="flex min-h-11 items-center gap-3.5 text-white transition-colors hover:text-gold-300"
              >
                <PhoneIcon className="size-5 shrink-0 text-gold-400" />
                <span>
                  <span className="block text-sm text-white/55">Call</span>
                  <span>{contact.phone}</span>
                </span>
              </a>
              <a
                href={mailtoLink}
                className="flex min-h-11 items-center gap-3.5 text-white transition-colors hover:text-gold-300"
              >
                <MailIcon className="size-5 shrink-0 text-gold-400" />
                <span>
                  <span className="block text-sm text-white/55">Email</span>
                  <span>{contact.email}</span>
                </span>
              </a>
            </div>

            <p className="mt-8 text-sm text-white/55">
              You will be speaking with {contact.person}.
            </p>
          </div>

          <div className="lg:col-span-6 lg:col-start-7">
            <InquiryForm dark defaultInterest={defaultInterest} />
          </div>
        </div>
      </div>
    </section>
  );
}
