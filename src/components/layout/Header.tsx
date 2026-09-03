"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { Logo } from "@/components/ui/Logo";
import { Button } from "@/components/ui/Button";
import { ShieldIcon, WhatsAppIcon } from "@/components/ui/Icons";
import { MobileNav } from "@/components/layout/MobileNav";
import { mainNav, siteConfig, travelGuardUrl, whatsappLink } from "@/data/siteConfig";
import { cn } from "@/lib/utils";

export function Header() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);

  // The header condenses once the hero is behind us.
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const isActive = (href: string) =>
    href === "/" ? pathname === "/" : pathname.startsWith(href);

  return (
    <header
      className={cn(
        "sticky top-0 z-50 w-full border-b transition-[padding,background-color,border-color,box-shadow] duration-500 ease-[var(--ease-expo-out)]",
        scrolled
          ? "border-navy-900/10 bg-cream-50/85 py-2 shadow-[var(--shadow-header)] backdrop-blur-xl backdrop-saturate-150"
          : "border-transparent bg-cream-50 py-3.5",
      )}
    >
      <div className="container-page flex items-center justify-between gap-6">
        <div
          className={cn(
            "origin-left transition-transform duration-500 ease-[var(--ease-expo-out)]",
            scrolled ? "scale-[0.86]" : "scale-100",
          )}
        >
          <Logo priority imageClassName="h-11 w-auto sm:h-13" />
        </div>

        {/* Desktop navigation */}
        <nav aria-label="Main" className="hidden lg:block">
          <ul className="flex items-center gap-1">
            {mainNav.map((item) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  aria-current={isActive(item.href) ? "page" : undefined}
                  className={cn(
                    "relative block rounded-md px-3.5 py-2 text-sm font-medium transition-colors duration-300",
                    isActive(item.href)
                      ? "text-navy-900"
                      : "text-ink-600 hover:text-navy-900",
                  )}
                >
                  {item.label}
                  {isActive(item.href) && (
                    <span className="absolute inset-x-3.5 -bottom-0.5 h-0.5 bg-gold-500" />
                  )}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div className="flex items-center gap-2.5">
          <Button
            href={whatsappLink(
              `Assalamu alaikum, I found ${siteConfig.name} online and would like to ask about your tours.`,
            )}
            variant="whatsapp"
            size="sm"
            /*
             * `max-sm:hidden`, not `hidden sm:inline-flex`. Button's base styles
             * already set `inline-flex`, and Tailwind emits `.inline-flex` after
             * `.hidden`, so the plain `hidden` would lose and the button would
             * stay visible on mobile. A media-query variant wins cleanly.
             */
            className="max-sm:hidden"
          >
            <WhatsAppIcon className="size-4.5" />
            WhatsApp
          </Button>
          <Button
            href={travelGuardUrl}
            variant="outline"
            size="sm"
            className="max-lg:hidden border-green-700/40 text-green-800 hover:border-green-700 hover:bg-green-100"
          >
            <ShieldIcon className="size-4.5" />
            Travel Guard
          </Button>
          <Button href="/contact" variant="primary" size="sm" className="max-xl:hidden">
            Inquire
          </Button>
          <MobileNav />
        </div>
      </div>
    </header>
  );
}
