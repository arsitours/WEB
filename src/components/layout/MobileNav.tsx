"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState, useSyncExternalStore } from "react";
import { createPortal } from "react-dom";
import { Button } from "@/components/ui/Button";
import {
  ShieldIcon,
  CloseIcon,
  MailIcon,
  MenuIcon,
  PhoneIcon,
  WhatsAppIcon,
} from "@/components/ui/Icons";
import {
  footerNav,
  mainNav,
  siteConfig,
  telLink,
  mailtoLink,
  travelGuardUrl,
  whatsappLink,
} from "@/data/siteConfig";

export function MobileNav() {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();

  // Navigating away must always close the menu. This is React's "adjust state
  // during render" pattern rather than an effect, so the menu is already closed
  // on the first render of the new route instead of flashing open then closing.
  const [routeAtRender, setRouteAtRender] = useState(pathname);
  if (routeAtRender !== pathname) {
    setRouteAtRender(pathname);
    setOpen(false);
  }

  // Lock the page behind the overlay, and allow Escape to dismiss it.
  useEffect(() => {
    if (!open) return;

    const { overflow, paddingRight } = document.body.style;
    const scrollbar = window.innerWidth - document.documentElement.clientWidth;
    document.body.style.overflow = "hidden";
    // Compensating for the scrollbar stops the page shifting as it locks.
    if (scrollbar > 0) document.body.style.paddingRight = `${scrollbar}px`;

    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    document.addEventListener("keydown", onKey);

    return () => {
      document.body.style.overflow = overflow;
      document.body.style.paddingRight = paddingRight;
      document.removeEventListener("keydown", onKey);
    };
  }, [open]);

  // Client-only check for the portal, without a setState-in-effect round trip:
  // the server snapshot is false and the client snapshot is true.
  const mounted = useSyncExternalStore(
    () => () => {},
    () => true,
    () => false,
  );

  const items = [...mainNav, { label: "Contact", href: "/contact" }];

  const secondary = [...footerNav.company, ...footerNav.explore].filter(
    (l) => !items.some((i) => i.href === l.href),
  );

  /*
   * The overlay is rendered into document.body rather than in place.
   *
   * MobileNav sits inside <Header>, which is `position: sticky`. Any transform
   * or will-change on an ancestor makes it a containing block for
   * `position: fixed` descendants, which trapped this full-screen overlay
   * inside the header's bounds instead of covering the viewport. A portal takes
   * it out of that context entirely, which is where a modal belongs anyway.
   *
   * Visibility is CSS-driven (see `.overlay` in globals.css). The panel stays
   * mounted and is hidden with `visibility`, so there is no unmount timing to
   * get wrong and no way to leave a stray full-screen layer over the page.
   */
  const overlay = (
    <div
      id="mobile-menu"
      className="overlay fixed inset-0 z-[60] flex flex-col bg-navy-900 lg:hidden"
      data-open={open}
      /*
       * While closed the panel is `visibility: hidden` (see `.overlay`), which
       * already takes it and its links out of the tab order; aria-hidden takes
       * it out of the accessibility tree. Verified: links inside a closed menu
       * cannot receive focus.
       */
      aria-hidden={!open}
      role="dialog"
      aria-modal="true"
      aria-label="Site menu"
    >
      <div className="container-page flex items-center justify-between py-4">
        <span className="font-display text-xl text-white">{siteConfig.name}</span>
        <button
          type="button"
          onClick={() => setOpen(false)}
          aria-label="Close menu"
          className="flex size-11 items-center justify-center rounded-md text-white transition-colors hover:bg-white/10"
        >
          <CloseIcon className="size-6" />
        </button>
      </div>

      <nav
        aria-label="Mobile"
        className="container-page flex-1 overflow-y-auto overscroll-contain pt-4 pb-8"
      >
        <ul>
          {items.map((item, i) => (
            <li key={item.href} className="border-b border-white/10">
              <Link
                href={item.href}
                data-stagger
                // Each item trails the one above it; the whole cascade is ~300ms.
                style={{ transitionDelay: open ? `${120 + i * 45}ms` : "0ms" }}
                className="block py-4 font-display text-2xl text-white transition-colors hover:text-gold-300"
              >
                {item.label}
              </Link>
            </li>
          ))}
        </ul>

        <ul className="mt-8 flex flex-wrap gap-x-6 gap-y-1">
          {secondary.map((link) => (
            <li key={link.href}>
              <Link
                href={link.href}
                className="inline-block py-2 text-sm text-white/60 transition-colors hover:text-white"
              >
                {link.label}
              </Link>
            </li>
          ))}
        </ul>
      </nav>

      <div className="border-t border-white/10 bg-navy-950/40 px-5 py-5 pb-[max(1.25rem,env(safe-area-inset-bottom))]">
        <Button
          href={whatsappLink(
            `Assalamu alaikum, I found ${siteConfig.name} online and would like to ask about your tours.`,
          )}
          variant="whatsapp"
          className="w-full"
        >
          <WhatsAppIcon className="size-5" />
          WhatsApp us
        </Button>
        <Button
          href={travelGuardUrl}
          variant="outline"
          dark
          className="mt-3 w-full border-green-600/60 text-green-100 hover:border-green-500 hover:bg-green-700/25"
        >
          <ShieldIcon className="size-5" />
          Travel Guard insurance
        </Button>
        <div className="mt-3 grid grid-cols-2 gap-3">
          <Button href={telLink} variant="outline" dark size="sm">
            <PhoneIcon className="size-4.5" />
            Call
          </Button>
          <Button href={mailtoLink} variant="outline" dark size="sm">
            <MailIcon className="size-4.5" />
            Email
          </Button>
        </div>
        <p className="mt-4 text-center text-sm text-white/55">
          {siteConfig.contact.phone}
        </p>
      </div>
    </div>
  );

  return (
    <>
      <button
        type="button"
        onClick={() => setOpen(true)}
        aria-label="Open menu"
        aria-expanded={open}
        aria-controls="mobile-menu"
        className="flex size-11 items-center justify-center rounded-md text-navy-900 transition-colors hover:bg-navy-900/[0.06] lg:hidden"
      >
        <MenuIcon className="size-6" />
      </button>

      {mounted ? createPortal(overlay, document.body) : null}
    </>
  );
}
