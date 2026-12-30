import type { MetadataRoute } from "next"
import { areas, guides } from "@/lib/content"
import { siteUrl } from "@/lib/site"

export default function sitemap(): MetadataRoute.Sitemap {
  const base = siteUrl()

  return [
    { url: `${base}/`, changeFrequency: "monthly", priority: 1 },
    { url: `${base}/guias`, changeFrequency: "monthly", priority: 0.8 },
    ...areas.map((area) => ({
      url: `${base}/areas/${area.slug}`,
      changeFrequency: "yearly" as const,
      priority: 0.7,
    })),
    ...guides.map((guide) => ({
      url: `${base}/guias/${guide.slug}`,
      changeFrequency: "yearly" as const,
      priority: 0.6,
    })),
  ]
}
