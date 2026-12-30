import type { MetadataRoute } from "next"
import { areas } from "@/lib/content"
import { siteUrl } from "@/lib/site"

export default function sitemap(): MetadataRoute.Sitemap {
  const base = siteUrl()

  return [
    { url: `${base}/`, changeFrequency: "monthly", priority: 1 },
    ...areas.map((area) => ({
      url: `${base}/areas/${area.slug}`,
      changeFrequency: "yearly" as const,
      priority: 0.7,
    })),
  ]
}
