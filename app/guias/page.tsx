import type { Metadata } from "next"
import Link from "next/link"
import { ArrowRight } from "lucide-react"
import { CtaLink } from "@/components/cta-link"
import { ReviewBadge } from "@/components/markers"
import { WhatsAppIcon } from "@/components/whatsapp-icon"
import { guides, readingMinutes } from "@/lib/content"
import { pageMetadata } from "@/lib/seo"
import { whatsappHref } from "@/lib/site"

export const metadata: Metadata = pageMetadata({
  title: "Guías legales en lenguaje sencillo",
  description:
    "Guías breves sobre despidos, deudas, citaciones y cómo preparar una consulta legal en Costa Rica, escritas en lenguaje sencillo.",
  path: "/guias",
})

export default function GuidesPage() {
  return (
    <main id="contenido">
      <div className="mx-auto max-w-6xl px-5 pb-20 pt-12 sm:px-8 sm:pt-16 lg:pb-28 lg:pt-20">
        <header className="max-w-3xl">
          <p className="eyebrow">Guías breves</p>
          <h1 className="mt-4 text-balance font-display text-4xl leading-[1.05] tracking-[-0.02em] sm:text-6xl">
            Entender su situación es el primer paso.
          </h1>
          <p className="mt-6 text-lg leading-relaxed text-muted-foreground">
            Información general sobre temas legales frecuentes en Costa Rica, escrita en
            lenguaje sencillo. Ninguna de estas guías sustituye una consulta sobre su
            caso particular.
          </p>
          <p className="mt-5 flex flex-wrap items-center gap-2 text-sm text-muted-foreground">
            <ReviewBadge />
            <span>Contenido legal general: debe ser validado antes de publicar.</span>
          </p>
        </header>

        <div className="mt-12 grid gap-x-10 gap-y-10 border-t border-foreground/20 pt-10 sm:grid-cols-2">
          {guides.map((guide) => (
            <article key={guide.slug}>
              <p className="flex flex-wrap items-center gap-x-2 gap-y-1 text-sm text-muted-foreground">
                <span className="font-medium text-accent">{guide.areaLabel}</span>
                <span aria-hidden="true">·</span>
                <span>{readingMinutes(guide)} min de lectura</span>
              </p>
              <h2 className="mt-2.5 text-balance font-display text-[1.7rem] leading-tight sm:text-3xl">
                <Link
                  href={`/guias/${guide.slug}`}
                  className="rounded-sm transition-colors hover:text-primary"
                >
                  {guide.title}
                </Link>
              </h2>
              <p className="mt-3 text-base leading-relaxed text-muted-foreground">
                {guide.excerpt}
              </p>
              <span
                aria-hidden="true"
                className="mt-4 inline-flex items-center gap-2 text-[15px] font-medium text-primary"
              >
                Leer guía
                <ArrowRight className="size-4" />
              </span>
            </article>
          ))}
        </div>

        <div className="mt-16 flex flex-col gap-6 rounded-3xl bg-primary p-7 text-primary-foreground sm:p-9 lg:flex-row lg:items-center lg:justify-between lg:gap-10">
          <div className="max-w-xl">
            <h2 className="text-balance font-display text-2xl leading-tight sm:text-3xl">
              ¿Prefiere conversarlo?
            </h2>
            <p className="mt-2 text-[15px] leading-relaxed text-primary-foreground/80">
              Cuente su caso con sus palabras y reciba orientación sobre cómo seguir.
            </p>
          </div>
          <CtaLink
            variant="light"
            href={whatsappHref()}
            target="_blank"
            rel="noopener noreferrer"
            className="shrink-0 self-start lg:self-auto"
          >
            <WhatsAppIcon className="size-5" />
            Escribir por WhatsApp
          </CtaLink>
        </div>
      </div>
    </main>
  )
}
