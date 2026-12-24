import type { Metadata } from "next"
import Link from "next/link"
import { notFound } from "next/navigation"
import { ArrowLeft, ArrowRight, ArrowUpRight, Check, Phone } from "lucide-react"
import { CtaLink } from "@/components/cta-link"
import { ReviewBadge } from "@/components/markers"
import { WhatsAppIcon } from "@/components/whatsapp-icon"
import { areas, getArea } from "@/lib/content"
import { pageMetadata } from "@/lib/seo"
import { site, whatsappHref } from "@/lib/site"

type AreaPageProps = {
  params: Promise<{ slug: string }>
}

export function generateStaticParams() {
  return areas.map((area) => ({ slug: area.slug }))
}

export async function generateMetadata({ params }: AreaPageProps): Promise<Metadata> {
  const { slug } = await params
  const area = getArea(slug)

  if (!area) return { title: "Área no encontrada" }

  return pageMetadata({
    title: `${area.name}: ${area.headline}`,
    description: `${area.summary} Orientación con el Lic. Eliecer Calderón en Costa Rica.`,
    path: `/areas/${area.slug}`,
  })
}

export default async function AreaPage({ params }: AreaPageProps) {
  const { slug } = await params
  const area = getArea(slug)

  if (!area) notFound()

  const otherAreas = areas.filter((item) => item.slug !== area.slug)

  return (
    <main id="contenido">
      <div className="mx-auto max-w-6xl px-5 pb-20 pt-10 sm:px-8 sm:pt-14 lg:pb-28">
        <Link
          href="/#areas"
          className="inline-flex min-h-11 items-center gap-2 rounded-md text-[15px] font-medium text-muted-foreground transition-colors hover:text-primary"
        >
          <ArrowLeft className="size-4" aria-hidden="true" />
          Todas las áreas
        </Link>

        <header className="mt-6 max-w-3xl">
          <p className="eyebrow">Área de práctica · {area.name}</p>
          <h1 className="mt-4 text-balance font-display text-4xl leading-[1.05] tracking-[-0.02em] sm:text-6xl">
            {area.headline}
          </h1>
          <p className="mt-6 text-lg leading-relaxed text-muted-foreground">
            {area.intro}
          </p>

          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <CtaLink
              href={whatsappHref(area.waMessage)}
              target="_blank"
              rel="noopener noreferrer"
            >
              <WhatsAppIcon className="size-5" />
              Escribir por WhatsApp
            </CtaLink>
            <CtaLink variant="outline" href={site.phoneHref}>
              <Phone className="size-5" aria-hidden="true" />
              Llamar al {site.phoneDisplay}
            </CtaLink>
          </div>
        </header>

        <div className="mt-14 grid gap-12 lg:grid-cols-12 lg:gap-10">
          <div className="lg:col-span-8">
            <section aria-labelledby="situaciones-title">
              <h2
                id="situaciones-title"
                className="font-display text-3xl leading-tight sm:text-4xl"
              >
                Situaciones frecuentes
              </h2>
              <p className="mt-3 max-w-2xl text-base leading-relaxed text-muted-foreground">
                Estos son algunos de los asuntos que suelen llegar a esta área. Si el
                suyo se parece a alguno, puede escribir con confianza y contarlo con sus
                palabras.
              </p>
              <ul className="mt-6 grid gap-3.5 border-t border-border pt-6">
                {area.situations.map((situation) => (
                  <li
                    key={situation}
                    className="flex gap-3.5 text-[17px] leading-relaxed"
                  >
                    <span
                      aria-hidden="true"
                      className="mt-2.5 size-1.5 shrink-0 rounded-full bg-accent"
                    />
                    <span>{situation}</span>
                  </li>
                ))}
              </ul>
            </section>

            <section
              aria-labelledby="documentos-title"
              className="mt-12 rounded-3xl border border-border bg-surface p-6 sm:p-8"
            >
              <h2
                id="documentos-title"
                className="font-display text-3xl leading-tight sm:text-4xl"
              >
                Documentos que conviene reunir
              </h2>
              <p className="mt-3 text-base leading-relaxed text-muted-foreground">
                No necesita tener todo para dar el primer paso. Si cuenta con alguno de
                estos documentos, téngalo a mano; si falta algo, se puede revisar
                después.
              </p>
              <ul className="mt-6 grid gap-3.5">
                {area.documents.map((document) => (
                  <li key={document} className="flex gap-3 text-base leading-relaxed">
                    <Check
                      className="mt-1 size-4 shrink-0 text-primary"
                      aria-hidden="true"
                    />
                    <span>{document}</span>
                  </li>
                ))}
              </ul>
              {area.note ? (
                <p className="mt-6 border-t border-border pt-5 text-base leading-relaxed text-foreground">
                  <span className="font-semibold">Tenga en cuenta: </span>
                  {area.note}
                </p>
              ) : null}
            </section>

            <div className="mt-8 grid gap-3">
              <p className="flex flex-wrap items-center gap-2 text-sm text-muted-foreground">
                <ReviewBadge />
                <span>Contenido legal general: debe ser validado antes de publicar.</span>
              </p>
              <p className="text-sm leading-relaxed text-muted-foreground">
                La información de esta página es general, propia del ordenamiento
                costarricense, y no sustituye una consulta sobre su caso particular.
              </p>
            </div>
          </div>

          <aside className="grid content-start gap-8 lg:col-span-4">
            <div className="rounded-3xl bg-primary p-6 text-primary-foreground sm:p-7">
              <h2 className="text-balance font-display text-2xl leading-tight">
                ¿Su situación encaja en esta área?
              </h2>
              <p className="mt-3 text-[15px] leading-relaxed text-primary-foreground/80">
                Cuente lo que pasó con sus palabras. WhatsApp es la vía más directa para
                empezar.
              </p>
              <div className="mt-5 grid gap-3">
                <CtaLink
                  variant="light"
                  href={whatsappHref(area.waMessage)}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <WhatsAppIcon className="size-5" />
                  Escribir por WhatsApp
                </CtaLink>
                <CtaLink variant="outlineLight" href={site.phoneHref}>
                  <Phone className="size-5" aria-hidden="true" />
                  Llamar al {site.phoneDisplay}
                </CtaLink>
              </div>
              <p className="mt-4 text-sm leading-relaxed text-primary-foreground/75">
                Se abrirá WhatsApp con un mensaje sobre {area.topicPhrase}; puede
                editarlo antes de enviar.
              </p>
            </div>

            <nav
              aria-label="Otras áreas de práctica"
              className="rounded-3xl border border-border bg-surface p-6 sm:p-7"
            >
              <h2 className="font-display text-2xl leading-tight">Otras áreas</h2>
              <ul className="mt-4 grid">
                {otherAreas.map((other) => (
                  <li key={other.slug} className="border-b border-border last:border-b-0">
                    <Link
                      href={`/areas/${other.slug}`}
                      className="flex min-h-11 items-center justify-between gap-4 rounded-md py-2.5 text-[15px] font-medium text-foreground transition-colors hover:text-primary"
                    >
                      <span>{other.name}</span>
                      <ArrowRight className="size-4 text-primary" aria-hidden="true" />
                    </Link>
                  </li>
                ))}
              </ul>
              <Link
                href="/#orientador"
                className="mt-5 inline-flex min-h-11 items-center gap-2 rounded-md text-sm font-medium text-primary underline underline-offset-4 transition-colors hover:text-accent"
              >
                Usar el orientador
                <ArrowUpRight className="size-4" aria-hidden="true" />
              </Link>
            </nav>
          </aside>
        </div>
      </div>
    </main>
  )
}
