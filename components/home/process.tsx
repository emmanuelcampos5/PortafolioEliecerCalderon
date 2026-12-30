import { CtaLink } from "@/components/cta-link"
import { Pending, ReviewBadge } from "@/components/markers"
import { WhatsAppIcon } from "@/components/whatsapp-icon"
import { processSteps } from "@/lib/content"
import { whatsappHref } from "@/lib/site"

export function Process() {
  return (
    <section
      id="proceso"
      aria-labelledby="proceso-title"
      className="scroll-mt-24 bg-primary-soft"
    >
      <div className="mx-auto max-w-6xl px-5 py-16 sm:px-8 sm:py-20 lg:py-28">
        <div className="max-w-2xl">
          <p className="eyebrow eyebrow-deep">Cómo es el proceso</p>
          <h2
            id="proceso-title"
            className="mt-4 text-balance font-display text-3xl leading-[1.1] tracking-[-0.01em] sm:text-5xl"
          >
            Desde el primer mensaje hasta el seguimiento.
          </h2>
          <p className="mt-4 text-lg leading-relaxed text-foreground/80">
            Esto es lo que puede esperar cuando se pone en contacto.
          </p>
        </div>

        <ol className="mt-12 grid gap-9 lg:grid-cols-4 lg:gap-8">
          {processSteps.map((step, index) => (
            <li key={step.title} className="border-t border-primary/30 pt-5">
              <span
                aria-hidden="true"
                className="font-display text-4xl leading-none text-accent sm:text-[2.75rem]"
              >
                {String(index + 1).padStart(2, "0")}
              </span>
              <h3 className="mt-3 text-balance font-display text-xl leading-snug">
                {step.title}
              </h3>
              <p className="mt-2 text-[15px] leading-relaxed text-foreground/80">
                {step.text}
              </p>
              {step.pending ? (
                <p className="mt-3">
                  <Pending detail={step.pending} />
                </p>
              ) : null}
            </li>
          ))}
        </ol>

        <div className="mt-12 flex flex-col gap-5 border-t border-primary/20 pt-8 sm:flex-row sm:items-center sm:justify-between">
          <p className="max-w-md text-base leading-relaxed text-foreground/85">
            El primer paso es contar lo que pasó, con sus palabras. Lo demás se ordena
            en el camino.
          </p>
          <CtaLink
            href={whatsappHref()}
            target="_blank"
            rel="noopener noreferrer"
            className="self-start sm:self-auto"
          >
            <WhatsAppIcon className="size-5" />
            Escribir por WhatsApp
          </CtaLink>
        </div>

        <p className="mt-6 flex flex-wrap items-center gap-x-2 gap-y-1 text-sm text-muted-foreground">
          <ReviewBadge />
          <span>Estos pasos describen la forma de trabajo y deben validarse.</span>
        </p>
      </div>
    </section>
  )
}
