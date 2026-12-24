"use client"

import { useState } from "react"
import Link from "next/link"
import { ArrowRight, Check } from "lucide-react"
import { CtaLink } from "@/components/cta-link"
import { ReviewBadge } from "@/components/markers"
import { WhatsAppIcon } from "@/components/whatsapp-icon"
import { areas, situations } from "@/lib/content"
import { whatsappHref } from "@/lib/site"
import { cn } from "@/lib/utils"

export function Orientador() {
  const [activeId, setActiveId] = useState(situations[0].id)
  const active = situations.find((item) => item.id === activeId) ?? situations[0]
  const area = active.areaSlug
    ? areas.find((item) => item.slug === active.areaSlug)
    : undefined
  const alsoArea = active.also
    ? areas.find((item) => item.slug === active.also)
    : undefined

  return (
    <section
      id="orientador"
      aria-labelledby="orientador-title"
      className="scroll-mt-24 bg-primary text-primary-foreground"
    >
      <div className="mx-auto max-w-6xl px-5 py-16 sm:px-8 sm:py-20 lg:py-28">
        <div className="max-w-2xl">
          <p className="eyebrow eyebrow-dark">Orientador</p>
          <h2
            id="orientador-title"
            className="mt-4 text-balance font-display text-3xl font-medium leading-[1.08] tracking-[-0.01em] sm:text-5xl"
          >
            ¿Qué le está pasando?
          </h2>
          <p className="mt-4 text-lg leading-relaxed text-primary-foreground/80">
            Elija la situación que más se parezca a la suya. Le mostraremos el área que
            podría aplicar, qué suele revisarse y un mensaje listo para enviar por
            WhatsApp.
          </p>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-6 lg:grid-cols-12 lg:gap-8">
          <div className="min-w-0 lg:col-span-5">
            <div
              role="group"
              aria-label="Situaciones frecuentes"
              className="-mx-5 flex snap-x gap-2 overflow-x-auto px-5 pb-2 sm:-mx-8 sm:px-8 lg:mx-0 lg:grid lg:grid-cols-1 lg:overflow-visible lg:px-0 lg:pb-0"
            >
              {situations.map((situation) => {
                const selected = situation.id === active.id
                return (
                  <button
                    key={situation.id}
                    type="button"
                    aria-pressed={selected}
                    onClick={() => setActiveId(situation.id)}
                    className={cn(
                      "flex min-h-12 shrink-0 snap-start items-center justify-between gap-3 whitespace-nowrap rounded-xl border px-4 py-3 text-left text-[15px] font-medium leading-snug transition-colors duration-200 focus-visible:outline-primary-foreground lg:w-full lg:shrink lg:whitespace-normal",
                      selected
                        ? "border-primary-foreground bg-primary-foreground text-primary"
                        : "border-primary-foreground/30 text-primary-foreground hover:border-primary-foreground/70 hover:bg-primary-foreground/10",
                    )}
                  >
                    <span>{situation.label}</span>
                    <ArrowRight
                      className={cn(
                        "size-4 shrink-0 transition-transform duration-200",
                        selected ? "translate-x-0.5" : "opacity-60",
                      )}
                      aria-hidden="true"
                    />
                  </button>
                )
              })}
            </div>
            <p className="mt-3 text-sm leading-relaxed text-primary-foreground/70">
              <span className="lg:hidden">
                Desplace las opciones para ver todas.{" "}
              </span>
              Si ninguna describe su caso, elija la última opción.
            </p>
          </div>

          <div className="min-w-0 lg:col-span-7">
            <div
              role="region"
              aria-live="polite"
              aria-label="Orientación según la situación elegida"
              className="rounded-3xl bg-surface p-6 text-foreground shadow-xl sm:p-8"
            >
              <div key={active.id} className="panel-in">
                <div className="flex flex-wrap items-center gap-2.5">
                  <span className="text-[13px] font-semibold uppercase tracking-[0.16em] text-accent">
                    {area ? "Área que podría aplicar" : "Orientación general"}
                  </span>
                  {area ? (
                    <span className="rounded-full bg-primary-soft px-3 py-1 text-sm font-medium text-primary-soft-foreground">
                      {area.name}
                    </span>
                  ) : null}
                </div>

                <h3 className="mt-4 text-balance font-display text-[1.65rem] leading-[1.15] sm:text-[2rem]">
                  {active.title}
                </h3>
                <p className="mt-3 text-base leading-relaxed text-muted-foreground">
                  {active.lead}
                </p>
                {active.urgency ? (
                  <p className="mt-4 text-[15px] font-medium leading-relaxed text-accent">
                    {active.urgency}
                  </p>
                ) : null}

                <p className="mt-6 text-sm font-semibold text-foreground">
                  Qué conviene revisar primero
                </p>
                <ul className="mt-3 grid gap-2.5">
                  {active.bullets.map((bullet) => (
                    <li
                      key={bullet}
                      className="flex gap-3 text-[15px] leading-relaxed text-foreground/90"
                    >
                      <Check className="mt-1 size-4 shrink-0 text-primary" aria-hidden="true" />
                      <span>{bullet}</span>
                    </li>
                  ))}
                </ul>

                {alsoArea ? (
                  <p className="mt-4 text-[15px] text-muted-foreground">
                    También podría relacionarse con{" "}
                    <Link
                      href={`/areas/${alsoArea.slug}`}
                      className="font-medium text-primary underline underline-offset-4 hover:text-accent"
                    >
                      {alsoArea.name}
                    </Link>
                    .
                  </p>
                ) : null}

                <div className="mt-7 grid gap-3 sm:grid-cols-[auto_1fr] sm:items-center">
                  <CtaLink
                    href={whatsappHref(active.waMessage)}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <WhatsAppIcon className="size-5" />
                    Abrir WhatsApp con este mensaje
                  </CtaLink>
                  <p className="text-sm leading-relaxed text-muted-foreground">
                    Se abre WhatsApp con el texto ya escrito. Puede editarlo antes de
                    enviarlo.
                  </p>
                </div>

                <div className="mt-6 flex flex-wrap items-center gap-x-3 gap-y-2 border-t border-border pt-5 text-sm text-muted-foreground">
                  <span>Orientación general, no es asesoría para su caso.</span>
                  <ReviewBadge />
                  {area ? (
                    <Link
                      href={`/areas/${area.slug}`}
                      className="font-medium text-primary underline underline-offset-4 hover:text-accent"
                    >
                      Ver más sobre {area.name}
                    </Link>
                  ) : null}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
