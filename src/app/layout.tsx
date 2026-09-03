import type { Metadata, Viewport } from "next";
import { Cormorant_Garamond, Inter_Tight } from "next/font/google";
import "./globals.css";

import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { StickyCallBar } from "@/components/layout/StickyCallBar";
import { SmoothScroll } from "@/components/motion/SmoothScroll";
import { JsonLd } from "@/components/JsonLd";
import { travelAgencySchema } from "@/lib/schema";
import { siteConfig } from "@/data/siteConfig";

/**
 * Fonts are self-hosted at build time by next/font, there is no request to
 * Google at runtime and therefore no render-blocking stylesheet.
 */
const cormorant = Cormorant_Garamond({
  variable: "--font-cormorant",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  style: ["normal", "italic"],
  display: "swap",
});

const interTight = Inter_Tight({
  variable: "--font-inter-tight",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.url),
  title: {
    default: `${siteConfig.name}, Halal Tours & Private Umrah Packages`,
    template: `%s, ${siteConfig.name}`,
  },
  description: siteConfig.description,
  applicationName: siteConfig.name,
  keywords: [
    "halal tours",
    "Islamic heritage tours",
    "Muslim group tours USA",
    "private Umrah packages",
    "Jordan and Jerusalem Islamic tour",
    "Andalusia Muslim tour",
    "Uzbekistan Islamic heritage tour",
    "halal travel North America",
  ],
  authors: [{ name: siteConfig.legalName }],
  creator: siteConfig.legalName,
  openGraph: {
    type: "website",
    locale: "en_US",
    url: siteConfig.url,
    siteName: siteConfig.name,
  },
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true, "max-image-preview": "large" },
  },
};

export const viewport: Viewport = {
  themeColor: "#0A2452",
  colorScheme: "light",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${cormorant.variable} ${interTight.variable} antialiased`}
    >
      <body className="flex min-h-dvh flex-col bg-cream-50">
        <JsonLd data={travelAgencySchema()} />
        <SmoothScroll />

        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[70] focus:rounded-md focus:bg-navy-900 focus:px-5 focus:py-3 focus:text-white"
        >
          Skip to content
        </a>

        <Header />

        {/* Bottom padding clears the mobile action bar so it never covers content. */}
        <main id="main" className="flex-1 pb-20 lg:pb-0">
          {children}
        </main>

        <Footer />
        <StickyCallBar />
      </body>
    </html>
  );
}
