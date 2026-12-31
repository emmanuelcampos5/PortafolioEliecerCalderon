import type { Metadata } from "next"

// Imagen que se muestra al compartir un enlace (WhatsApp, Facebook, etc.).
export const shareImage = {
  url: "/images/compartir.jpg",
  width: 1200,
  height: 630,
  alt: "Lic. Eliecer Calderón, abogado en Costa Rica.",
  type: "image/jpeg",
}

export function pageMetadata({
  title,
  description,
  path,
}: {
  title: string
  description: string
  path: string
}): Metadata {
  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: {
      type: "website",
      locale: "es_CR",
      siteName: "Lic. Eliecer Calderón",
      images: [shareImage],
      title,
      description,
      url: path,
    },
    twitter: {
      card: "summary_large_image",
      images: [shareImage],
      title,
      description,
    },
  }
}
