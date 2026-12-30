import type { Metadata } from "next"
import { About } from "@/components/home/about"
import { AreasIndex } from "@/components/home/areas-index"
import { Contact } from "@/components/home/contact"
import { Faq } from "@/components/home/faq"
import { GuidesPreview } from "@/components/home/guides-preview"
import { Hero } from "@/components/home/hero"
import { Prepare } from "@/components/home/prepare"
import { Process } from "@/components/home/process"
import { Orientador } from "@/components/orientador"
import { faqs } from "@/lib/content"

const homeDescription =
  "Asesoría legal con ética, rigor y cercanía en Costa Rica: áreas penal, civil, comercial, administrativa, de familia, laboral y constitucional. Escríbale por WhatsApp al +506 8823 5433."

export const metadata: Metadata = {
  title: { absolute: "Lic. Eliecer Calderón | Abogado en Costa Rica" },
  description: homeDescription,
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    locale: "es_CR",
    siteName: "Lic. Eliecer Calderón",
    title: "Lic. Eliecer Calderón | Abogado en Costa Rica",
    description: homeDescription,
    url: "/",
  },
  twitter: {
    card: "summary",
    title: "Lic. Eliecer Calderón | Abogado en Costa Rica",
    description: homeDescription,
  },
}

const faqJsonLd = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: faqs
    .filter((item): item is { question: string; answer: string } =>
      Boolean(item.answer),
    )
    .map((item) => ({
      "@type": "Question",
      name: item.question,
      acceptedAnswer: { "@type": "Answer", text: item.answer },
    })),
}

export default function HomePage() {
  return (
    <>
      <main id="contenido">
        <Hero />
        <Orientador />
        <AreasIndex />
        <Process />
        <Prepare />
        <About />
        <GuidesPreview />
        <Faq />
        <Contact />
      </main>

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }}
      />
    </>
  )
}
