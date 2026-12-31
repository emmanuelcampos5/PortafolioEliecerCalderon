import { Analytics } from "@vercel/analytics/next"
import type { Metadata, Viewport } from "next"
import { Fraunces, Geist } from "next/font/google"
import "./globals.css"
import { SiteFooter } from "@/components/site-footer"
import { SiteHeader } from "@/components/site-header"
import { WhatsAppFloat } from "@/components/whatsapp-float"
import { shareImage } from "@/lib/seo"
import { siteUrl } from "@/lib/site"

const geist = Geist({
  subsets: ["latin"],
  variable: "--font-geist",
  display: "swap",
})

const fraunces = Fraunces({
  subsets: ["latin"],
  variable: "--font-fraunces",
  display: "swap",
  style: ["normal", "italic"],
})

const siteDescription =
  "Asesoría legal con ética, rigor y cercanía en Costa Rica: áreas penal, civil, comercial, administrativa, de familia, laboral y constitucional. Escríbale por WhatsApp al +506 8823 5433."

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl()),
  title: {
    default: "Lic. Eliecer Calderón | Abogado en Costa Rica",
    template: "%s | Lic. Eliecer Calderón",
  },
  description: siteDescription,
  applicationName: "Lic. Eliecer Calderón",
  authors: [{ name: "Eliecer Calderón" }],
  creator: "Eliecer Calderón",
  keywords: [
    "abogado Costa Rica",
    "asesoría legal Costa Rica",
    "Lic. Eliecer Calderón",
    "abogado penal Costa Rica",
    "abogado civil Costa Rica",
    "abogado comercial Costa Rica",
    "abogado administrativo Costa Rica",
    "abogado de familia Costa Rica",
    "abogado laboral Costa Rica",
    "abogado constitucional Costa Rica",
  ],
  openGraph: {
    type: "website",
    locale: "es_CR",
    siteName: "Lic. Eliecer Calderón",
    images: [shareImage],
    title: "Lic. Eliecer Calderón | Abogado en Costa Rica",
    description: siteDescription,
  },
  twitter: {
    card: "summary_large_image",
    images: [shareImage],
    title: "Lic. Eliecer Calderón | Abogado en Costa Rica",
    description: siteDescription,
  },
  robots: { index: true, follow: true },
}

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  colorScheme: "light",
  themeColor: "#123561",
}

const legalServiceJsonLd = {
  "@context": "https://schema.org",
  "@type": "LegalService",
  name: "Lic. Eliecer Calderón",
  description:
    "Asesoría legal independiente en Costa Rica en materia penal, civil, comercial, administrativa, de familia, laboral y constitucional.",
  url: siteUrl(),
  telephone: "+506 8823 5433",
  email: "Elicalperez@yahoo.es",
  sameAs: ["https://wa.me/50688235433"],
  areaServed: { "@type": "Country", name: "Costa Rica" },
  knowsLanguage: "es",
  founder: {
    "@type": "Person",
    name: "Eliecer Calderón",
    jobTitle: "Licenciado en Derecho",
  },
  knowsAbout: [
    "Derecho penal",
    "Derecho civil",
    "Derecho comercial",
    "Derecho administrativo",
    "Derecho de familia",
    "Derecho laboral",
    "Derecho constitucional",
  ],
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html
      lang="es-CR"
      className={`${geist.variable} ${fraunces.variable} bg-background`}
    >
      <body className="min-h-dvh bg-background font-sans text-foreground antialiased">
        <a
          href="#contenido"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-lg focus:bg-primary focus:px-4 focus:py-2.5 focus:text-base focus:font-medium focus:text-primary-foreground"
        >
          Saltar al contenido
        </a>

        <SiteHeader />

        {children}

        <SiteFooter />
        <WhatsAppFloat />

        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(legalServiceJsonLd) }}
        />

        {process.env.NODE_ENV === "production" && <Analytics />}
      </body>
    </html>
  )
}
