import Link from "next/link"
import { ArrowRight } from "lucide-react"
import { guides, readingMinutes } from "@/lib/content"

export function GuidesPreview() {
  return (
    <section
      id="guias"
      aria-labelledby="guias-title"
      className="scroll-mt-24 pb-16 sm:pb-20 lg:pb-24"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
          <div className="max-w-2xl">
            <p className="eyebrow">Guías breves</p>
            <h2
              id="guias-title"
              className="mt-4 text-balance font-display text-3xl leading-[1.1] tracking-[-0.01em] sm:text-5xl"
            >
              Información clara para entender su situación.
            </h2>
            <p className="mt-4 text-lg leading-relaxed text-muted-foreground">
              Guías en lenguaje sencillo sobre temas legales frecuentes en Costa Rica.
              Son información general y no sustituyen una consulta.
            </p>
          </div>
          <Link
            href="/guias"
            className="inline-flex min-h-11 shrink-0 items-center gap-2 self-start rounded-md text-[15px] font-medium text-primary underline underline-offset-4 transition-colors hover:text-accent sm:self-auto"
          >
            Todas las guías
            <ArrowRight className="size-4" aria-hidden="true" />
          </Link>
        </div>

        <div className="mt-10 grid gap-x-10 gap-y-10 sm:grid-cols-2">
          {guides.map((guide) => (
            <article key={guide.slug} className="border-t border-foreground/20 pt-5">
              <p className="flex flex-wrap items-center gap-x-2 gap-y-1 text-sm text-muted-foreground">
                <span className="font-medium text-accent">{guide.areaLabel}</span>
                <span aria-hidden="true">·</span>
                <span>{readingMinutes(guide)} min de lectura</span>
              </p>
              <h3 className="mt-2.5 text-balance font-display text-2xl leading-tight">
                <Link
                  href={`/guias/${guide.slug}`}
                  className="rounded-sm transition-colors hover:text-primary"
                >
                  {guide.title}
                </Link>
              </h3>
              <p className="mt-2.5 text-[15px] leading-relaxed text-muted-foreground">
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
      </div>
    </section>
  )
}
