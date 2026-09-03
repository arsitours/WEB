"use client";

import { PhoneIcon, WhatsAppIcon } from "@/components/ui/Icons";
import { siteConfig, telLink, whatsappLink } from "@/data/siteConfig";

/**
 * Persistent WhatsApp and Call actions, mobile only.
 *
 * The page reserves space for this at the bottom of the body (see the padding
 * on <main> in the root layout) so it never sits on top of real content.
 */
export function StickyCallBar() {
  return (
    <div className="fixed inset-x-0 bottom-0 z-40 border-t border-navy-900/10 bg-cream-50/95 backdrop-blur-md pb-[env(safe-area-inset-bottom)] lg:hidden">
      <div className="grid grid-cols-2 gap-2 px-3 py-2.5">
        <a
          href={whatsappLink(
            `Assalamu alaikum, I found ${siteConfig.name} online and would like to ask about your tours.`,
          )}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex min-h-11 items-center justify-center gap-2 rounded-md bg-[#25D366] px-4 text-sm font-semibold text-[#06231a] transition-colors active:bg-[#16a34a]"
        >
          <WhatsAppIcon className="size-5" />
          WhatsApp
        </a>
        <a
          href={telLink}
          className="inline-flex min-h-11 items-center justify-center gap-2 rounded-md bg-navy-900 px-4 text-sm font-semibold text-white transition-colors active:bg-navy-950"
        >
          <PhoneIcon className="size-5" />
          Call us
        </a>
      </div>
    </div>
  );
}
