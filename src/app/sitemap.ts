import type { MetadataRoute } from "next";
import { DOCUMENT_SUMMARIES } from "@/data/documentSummaries";
import { getSiteUrl } from "@/lib/seo";

export default function sitemap(): MetadataRoute.Sitemap {
  const siteUrl = getSiteUrl();

  const staticRoutes: MetadataRoute.Sitemap = [
    { url: `${siteUrl}/`, changeFrequency: "weekly", priority: 1.0 },
    { url: `${siteUrl}/assistant`, changeFrequency: "weekly", priority: 0.9 },
    { url: `${siteUrl}/journey`, changeFrequency: "weekly", priority: 0.9 },
    { url: `${siteUrl}/schemes`, changeFrequency: "weekly", priority: 0.9 },
    { url: `${siteUrl}/documents`, changeFrequency: "weekly", priority: 0.9 },
    { url: `${siteUrl}/updates`, changeFrequency: "weekly", priority: 0.9 },
    { url: `${siteUrl}/services`, changeFrequency: "weekly", priority: 0.8 },
    { url: `${siteUrl}/checklist`, changeFrequency: "weekly", priority: 0.8 },
    { url: `${siteUrl}/offices`, changeFrequency: "weekly", priority: 0.8 },
    { url: `${siteUrl}/how-it-works`, changeFrequency: "monthly", priority: 0.7 },
    { url: `${siteUrl}/privacy`, changeFrequency: "monthly", priority: 0.5 },
  ];

  const documentRoutes: MetadataRoute.Sitemap = DOCUMENT_SUMMARIES.map((doc) => ({
    url: `${siteUrl}/documents/${doc.slug}`,
    changeFrequency: "weekly",
    priority: 0.85,
  }));

  return [...staticRoutes, ...documentRoutes];
}
