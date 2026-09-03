import Link from "next/link";
import Image from "next/image";
import {
  footerNav,
  mailtoLink,
  siteConfig,
  telLink,
  whatsappLink,
} from "@/data/siteConfig";
import {
  GoogleMapPinIcon,
  SparkIcon,
  MailIcon,
  PhoneIcon,
  PinIcon,
  WhatsAppIcon,
} from "@/components/ui/Icons";
import { StarDivider } from "@/components/ui/GeometricMotif";

const year = new Date().getFullYear();

export function Footer() {
  const { contact } = siteConfig;

  return (
    <footer className="bg-navy-900 text-white/70">
      <div className="container-page py-16 lg:py-20">
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-8">
          {/* Brand and contact */}
          <div className="lg:col-span-5">
            <Image
              src="/images/brand/logo.webp"
              alt={siteConfig.name}
              width={276}
              height={219}
              className="h-16 w-auto"
            />
            <p className="flourish mt-6 text-2xl text-gold-300">
              {siteConfig.flourish.general}
            </p>

            <address className="mt-8 space-y-3.5 not-italic">
              <a
                href={whatsappLink()}
                target="_blank"
                rel="noopener noreferrer"
                className="link-wipe inline-flex items-center gap-3 text-white transition-colors hover:text-gold-300"
              >
                <WhatsAppIcon className="size-5 shrink-0 text-gold-400" />
                <span>{contact.phone}</span>
              </a>
              <div className="flex items-center gap-3">
                <MailIcon className="size-5 shrink-0 text-gold-400" />
                <a href={mailtoLink} className="link-wipe hover:text-white">
                  {contact.email}
                </a>
              </div>
              <div className="flex items-start gap-3">
                <PinIcon className="mt-0.5 size-5 shrink-0 text-gold-400" />
                <span>
                  {contact.address.street}
                  <br />
                  {contact.address.city}, {contact.address.region}{" "}
                  {contact.address.postalCode}
                  <br />
                  {contact.address.country}
                  <a
                    href={siteConfig.googleBusiness.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="link-wipe mt-1 inline-flex min-h-11 items-center gap-2 py-2 text-sm text-white transition-colors hover:text-gold-300"
                  >
                    <GoogleMapPinIcon className="size-4 shrink-0" />
                    Find us on Google
                  </a>
                </span>
              </div>
            </address>

            <p className="mt-6 text-sm">
              Contact: <span className="text-white">{contact.person}</span>
            </p>
          </div>

          {/* Link columns */}
          <div className="grid gap-10 sm:grid-cols-2 lg:col-span-5 lg:col-start-7">
            <nav aria-label="Explore">
              <h2 className="text-base font-semibold text-white">Explore</h2>
              <span
                aria-hidden="true"
                className="mt-3 mb-4 block h-px w-10 bg-gold-500"
              />
              <ul className="space-y-0.5">
                {footerNav.explore.map((link) => (
                  <li key={link.href}>
                    <Link
                      href={link.href}
                      className="link-wipe inline-block py-2 text-sm hover:text-white"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>

            <nav aria-label="Company">
              <h2 className="text-base font-semibold text-white">Company</h2>
              <span
                aria-hidden="true"
                className="mt-3 mb-4 block h-px w-10 bg-gold-500"
              />
              <ul className="space-y-0.5">
                {footerNav.company.map((link) => (
                  <li key={link.href}>
                    <Link
                      href={link.href}
                      className="link-wipe inline-block py-2 text-sm hover:text-white"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
          </div>
        </div>

        {/* Quick actions */}
        <div className="mt-14 flex flex-col gap-4 border-t border-white/12 pt-8 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-sm">
            We provide international air tickets too, if you need them.
          </p>
          <div className="flex flex-wrap gap-3">
            <a
              href={whatsappLink()}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-11 items-center gap-2 rounded-md bg-[#25D366] px-5 text-sm font-semibold text-[#06231a] transition-colors hover:bg-[#1ebe5a]"
            >
              <WhatsAppIcon className="size-4.5" />
              WhatsApp
            </a>
            <a
              href={telLink}
              className="inline-flex min-h-11 items-center gap-2 rounded-md border border-white/30 px-5 text-sm font-medium text-white transition-colors hover:border-white/70 hover:bg-white/10"
            >
              <PhoneIcon className="size-4.5" />
              Call us
            </a>
          </div>
        </div>

        {/* A quiet seam closing the page, echoing the mark that opened the hero. */}
        <StarDivider className="mt-8 text-gold-400/70" />

        {/* Legal */}
        <div className="mt-8 flex flex-col gap-4 border-t border-white/12 pt-8 text-sm sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {year} {siteConfig.legalName}. All rights reserved.
          </p>

          {/* Small credit for whoever built the site. */}
          <a
            href={`mailto:${siteConfig.webServices.email}?subject=${encodeURIComponent(
              "Website enquiry from arsitours.com",
            )}`}
            className="link-wipe inline-flex min-h-11 items-center gap-2 py-2 text-xs text-white/45 transition-colors hover:text-gold-300"
          >
            <SparkIcon aria-hidden="true" className="size-3.5 shrink-0" />
            {siteConfig.webServices.line} Web &amp; digital services, get in touch.
          </a>
          <ul className="flex flex-wrap gap-x-6 gap-y-2">
            {footerNav.legal.map((link) => (
              <li key={link.href}>
                <Link
                  href={link.href}
                  className="link-wipe inline-block py-2 hover:text-white"
                >
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </footer>
  );
}
