import { CtaLink } from "@/components/cta-link"
import { FaqList } from "@/components/faq-list"
import { WhatsAppIcon } from "@/components/whatsapp-icon"
import { whatsappHref } from "@/lib/site"

export function Faq() {
  return (
    <section
      id="preguntas"
      aria-labelledby="preguntas-title"
      className="scroll-mt-24 border-t border-border py-16 sm:py-20 lg:py-24"
    >
      <div className="mx-auto grid max-w-6xl gap-10 px-5 sm:px-8 lg:grid-cols-12 lg:gap-8">
        <div className="lg:col-span-4">
          <p className="eyebrow">Preguntas frecuentes</p>
          <h2
            id="preguntas-title"
            className="mt-4 text-balance font-display text-3xl leading-[1.1] tracking-[-0.01em] sm:text-[2.6rem]"
          >
            Dudas que suelen surgir antes de escribir.
          </h2>
          <p className="mt-5 text-[15px] leading-relaxed text-muted-foreground">
            Si su pregunta no aparece aquí, escríbala por WhatsApp. No hace falta que
            sepa en qué área está su caso.
          </p>
          <CtaLink
            variant="outline"
            href={whatsappHref()}
            target="_blank"
            rel="noopener noreferrer"
            size="sm"
            className="mt-6"
          >
            <WhatsAppIcon className="size-4.5" />
            Hacer una pregunta
          </CtaLink>
        </div>

        <div className="lg:col-span-8">
          <FaqList />
        </div>
      </div>
    </section>
  )
}
