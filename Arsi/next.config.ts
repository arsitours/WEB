import type { NextConfig } from "next";
import path from "node:path";

const nextConfig: NextConfig = {
  // Without this, Next walks up and finds a lock file in the home directory and
  // treats it as the workspace root.
  turbopack: {
    root: path.resolve(__dirname),
  },

  images: {
    // AVIF first, WebP as the fallback.
    formats: ["image/avif", "image/webp"],
    deviceSizes: [375, 414, 640, 768, 1024, 1280, 1536, 1920],
    imageSizes: [96, 128, 200, 256, 320, 384],
  },

  /**
   * The previous site was a Squarespace build with a different URL structure.
   * These keep the old addresses working so existing links and search results
   * do not land on a 404.
   */
  async redirects() {
    return [
      { source: "/home", destination: "/", permanent: true },
      { source: "/contact-us", destination: "/contact", permanent: true },
      { source: "/about-us", destination: "/about", permanent: true },
      { source: "/custom-packages", destination: "/private-tours", permanent: true },
      { source: "/trip-packages", destination: "/tours", permanent: true },
      { source: "/upcoming-tours-2024", destination: "/tours", permanent: true },
      { source: "/upcoming-tours-2025", destination: "/tours", permanent: true },
      { source: "/upcoming-tours-2026", destination: "/tours", permanent: true },
      { source: "/recent-trips", destination: "/gallery", permanent: true },
      { source: "/testimonials", destination: "/about", permanent: true },
      { source: "/travel-guard", destination: "/faq", permanent: true },

      // Destination pages
      { source: "/jordanjerusalem", destination: "/tours/jordan-jerusalem", permanent: true },
      { source: "/jordan-jerusalem", destination: "/tours/jordan-jerusalem", permanent: true },
      { source: "/spain-morocco", destination: "/tours/morocco-spain", permanent: true },
      { source: "/morocco-spain", destination: "/tours/morocco-spain", permanent: true },
      {
        source: "/balkans-bosnia-croatia-montenegro-albania-kosovo",
        destination: "/tours/balkans",
        permanent: true,
      },
      { source: "/balkans", destination: "/tours/balkans", permanent: true },
      { source: "/dubai-uae", destination: "/tours/dubai-uae", permanent: true },
      { source: "/istanbul-turkey", destination: "/tours/turkey", permanent: true },
      { source: "/turkey", destination: "/tours/turkey", permanent: true },
      { source: "/uzbekistan", destination: "/tours/uzbekistan", permanent: true },
      { source: "/china", destination: "/tours/china", permanent: true },
      { source: "/egypt", destination: "/tours/egypt", permanent: true },
      { source: "/pakistan", destination: "/tours/pakistan", permanent: true },
      { source: "/india", destination: "/tours/india", permanent: true },
      { source: "/new-zealand", destination: "/tours/new-zealand", permanent: true },
      { source: "/umrah-packages", destination: "/umrah", permanent: true },
      { source: "/private-umrah", destination: "/umrah", permanent: true },
    ];
  },
};

export default nextConfig;
