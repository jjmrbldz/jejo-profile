import type { MetadataRoute } from "next";
import { LAST_UPDATED, SITE_URL, caseStudies } from "@/lib/profile";

export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date(LAST_UPDATED);

  return [
    { url: SITE_URL, lastModified, changeFrequency: "monthly", priority: 1 },
    ...caseStudies.map((item) => ({
      url: `${SITE_URL}/work/${item.slug}`,
      lastModified,
      changeFrequency: "monthly" as const,
      priority: 0.8,
    })),
    { url: `${SITE_URL}/cv`, lastModified, changeFrequency: "monthly", priority: 0.7 },
  ];
}
