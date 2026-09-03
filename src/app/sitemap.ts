import type { MetadataRoute } from "next";
import { siteConfig } from "@/data/siteConfig";
import { tours } from "@/data/tours";

/**
 * Generated from the tour data, so adding a tour adds it to the sitemap
 * automatically. Served at /sitemap.xml.
 */
export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();

  const staticRoutes: Array<{
    path: string;
    priority: number;
    changeFrequency: MetadataRoute.Sitemap[number]["changeFrequency"];
  }> = [
    { path: "/", priority: 1, changeFrequency: "weekly" },
    { path: "/tours", priority: 0.9, changeFrequency: "weekly" },
    { path: "/umrah", priority: 0.9, changeFrequency: "monthly" },
    { path: "/group-tours", priority: 0.8, changeFrequency: "monthly" },
    { path: "/private-tours", priority: 0.8, changeFrequency: "monthly" },
    { path: "/brochures", priority: 0.7, changeFrequency: "monthly" },
    { path: "/services", priority: 0.6, changeFrequency: "yearly" },
    { path: "/travel-guard", priority: 0.7, changeFrequency: "yearly" },
    { path: "/gallery", priority: 0.6, changeFrequency: "monthly" },
    { path: "/about", priority: 0.6, changeFrequency: "yearly" },
    { path: "/faq", priority: 0.6, changeFrequency: "monthly" },
    { path: "/contact", priority: 0.7, changeFrequency: "yearly" },
    { path: "/privacy-policy", priority: 0.2, changeFrequency: "yearly" },
    { path: "/terms-conditions", priority: 0.2, changeFrequency: "yearly" },
  ];

  return [
    ...staticRoutes.map((route) => ({
      url: `${siteConfig.url}${route.path === "/" ? "" : route.path}`,
      lastModified: now,
      changeFrequency: route.changeFrequency,
      priority: route.priority,
    })),
    ...tours.map((tour) => ({
      url: `${siteConfig.url}/tours/${tour.slug}`,
      lastModified: now,
      changeFrequency: "monthly" as const,
      priority: 0.8,
    })),
  ];
}
