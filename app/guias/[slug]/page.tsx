import type { Metadata } from "next"
import Link from "next/link"
import { notFound } from "next/navigation"
import { ArrowLeft, ArrowRight, Phone } from "lucide-react"
import { CtaLink } from "@/components/cta-link"
import { ReviewBadge } from "@/components/markers"
import { WhatsAppIcon } from "@/components/whatsapp-icon"
import { getGuide, guides, readingMinutes } from "@/lib/content"
import { pageMetadata } from "@/lib/seo"
import { site, whatsappHref } from "@/lib/site"

type GuidePageProps = {
  params: Promise<{ slug: string }>
}

export function generateStaticParams() {
  return guides.map((guide) => ({ slug: guide.slug }))
}

export async function generateMetadata({ params }: GuidePageProps): Promise<Metadata> {
  const { slug } = await params
  const guide = getGuide(slug)

  if (!guide) return { title: "Guía no encontrada" }

  return pageMetadata({
    title: guide.title,
    description: guide.excerpt,
    path: `/guias/${guide.slug}`,
  })
}

export default async function GuidePage({ params }: GuidePageProps) {
  const { slug } = await params
  const guide = getGuide(slug)

  if (!guide) notFound()

  const related = guides.filter((item) => item.slug !== guide.slug).slice(0, 2)

  return (
    <main id="contenido">
      <article className="mx-auto max-w-3xl px-5 pb-20 pt-10 sm:px-8 sm:pt-14 lg:pb-28">
        <Link
          href="/guias"
          className="inline-flex min-h-11 items-center gap-2 rounded-md text-[15px] font-medium text-muted-foreground transition-colors hover:text-primary"
        >
          <ArrowLeft className="size-4" aria-hidden="true" />
          Todas las guías
        </Link>

        <header className="mt-5">
          <p className="flex flex-wrap items-center gap-x-2 gap-y-1 text-sm text-muted-foreground">
            <span className="font-medium text-accent">{guide.areaLabel}</span>
            <span aria-hidden="true">·</span>
            <span>{readingMinutes(guide)} min de lectura</span>
          </p>
          <h1 className="mt-3 text-balance font-display text-4xl leading-[1.07] tracking-[-0.02em] sm:text-5xl">
            {guide.title}
          </h1>
          <p className="mt-5 text-lg leading-relaxed text-muted-foreground">
            {guide.excerpt}
          </p>
          <p className="mt-5 flex flex-wrap items-center gap-2 text-sm text-muted-foreground">
            <ReviewBadge />
            <span>Contenido legal general: debe ser validado antes de publicar.</span>
          </p>
        </header>

        <div className="mt-10 grid gap-5 border-t border-border pt-8">
          {guide.blocks.map((block, index) => {
            if (block.type === "h2") {
              return (
                <h2
                  key={index}
                  className="mt-5 text-balance font-display text-2xl leading-snug sm:text-[1.75rem]"
                >
                  {block.text}
                </h2>
              )
            }

            if (block.type === "ul") {
              return (
                <ul key={index} className="grid gap-2.5">
                  {block.items.map((item) => (
                    <li
                      key={item}
                      className="flex gap-3.5 text-[17px] leading-[1.65] text-foreground/90"
                    >
                      <span
                        aria-hidden="true"
                        className="mt-2.5 size-1.5 shrink-0 rounded-full bg-accent"
                      />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              )
            }

            if (block.type === "aside") {
              return (
                <aside
                  key={index}
                  className="mt-4 rounded-2xl bg-primary-soft px-5 py-5 text-base leading-relaxed text-foreground"
                >
                  <p>{block.text}</p>
                </aside>
              )
            }

            return (
              <p key={index} className="text-[17px] leading-[1.7] text-foreground/90">
                {block.text}
              </p>
            )
          })}
        </div>

        <section
          aria-labelledby="guide-cta-title"
          className="mt-12 rounded-3xl border border-border bg-surface p-6 sm:p-8"
        >
          <h2
            id="guide-cta-title"
            className="text-balance font-display text-2xl leading-tight sm:text-3xl"
          >
            ¿Le quedó alguna duda sobre su caso?
          </h2>
          <p className="mt-3 max-w-xl text-base leading-relaxed text-muted-foreground">
            Esta guía es información general. Si quiere orientación sobre su situación,
            escríbale al Lic. Calderón con lo esencial y las fechas que recuerde.
          </p>
          <div className="mt-6 flex flex-col gap-3 sm:flex-row">
            <CtaLink
              href={whatsappHref(guide.waMessage)}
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
        </section>

        <nav aria-label="Otras guías" className="mt-12 border-t border-border pt-8">
          <h2 className="text-[13px] font-semibold uppercase tracking-[0.18em] text-muted-foreground">
            Otras guías
          </h2>
          <ul className="mt-4 grid gap-3 sm:grid-cols-2">
            {related.map((item) => (
              <li key={item.slug}>
                <Link
                  href={`/guias/${item.slug}`}
                  className="group flex h-full flex-col gap-2 rounded-2xl border border-border bg-surface p-5 transition-colors hover:bg-primary-soft/60"
                >
                  <span className="text-sm font-medium text-accent">{item.areaLabel}</span>
                  <span className="text-balance font-display text-xl leading-snug">
                    {item.title}
                  </span>
                  <span className="mt-auto inline-flex items-center gap-2 pt-2 text-[15px] font-medium text-primary">
                    Leer guía
                    <ArrowRight
                      className="size-4 transition-transform duration-200 group-hover:translate-x-1"
                      aria-hidden="true"
                    />
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <p className="mt-10 text-sm leading-relaxed text-muted-foreground">
          Información general, propia del ordenamiento costarricense, con fines
          educativos. No constituye asesoría legal para un caso particular ni garantiza
          resultados.
        </p>
      </article>
    </main>
  )
}
