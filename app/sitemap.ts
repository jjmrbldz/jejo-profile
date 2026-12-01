import type { MetadataRoute } from "next";
import { LAST_UPDATED, SITE_URL, caseStudies } from "@/lib/profile";
import { getPosts } from "@/lib/writing";

export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date(LAST_UPDATED);
  const posts = getPosts().filter((post) => post.status === "published");

  return [
    { url: SITE_URL, lastModified, changeFrequency: "monthly", priority: 1 },
    ...caseStudies.map((item) => ({
      url: `${SITE_URL}/work/${item.slug}`,
      lastModified,
      changeFrequency: "monthly" as const,
      priority: 0.8,
    })),
    ...(posts.length
      ? [
          { url: `${SITE_URL}/writing`, lastModified: new Date(posts[0].date), changeFrequency: "weekly" as const, priority: 0.7 },
          ...posts.map((post) => ({
            url: `${SITE_URL}/writing/${post.slug}`,
            lastModified: new Date(post.updated ?? post.date),
            changeFrequency: "yearly" as const,
            priority: 0.7,
          })),
        ]
      : []),
    { url: `${SITE_URL}/cv`, lastModified, changeFrequency: "monthly", priority: 0.7 },
  ];
}
