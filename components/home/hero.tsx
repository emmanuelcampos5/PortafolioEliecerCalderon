import { Phone } from "lucide-react"
import { CtaLink } from "@/components/cta-link"
import { LawyerPhoto } from "@/components/lawyer-photo"
import { WhatsAppIcon } from "@/components/whatsapp-icon"
import { site, whatsappHref } from "@/lib/site"

export function Hero() {
  return (
    <section id="inicio" className="scroll-mt-24">
      <div className="mx-auto grid max-w-6xl items-center gap-12 px-5 pb-16 pt-12 sm:px-8 sm:pt-16 lg:grid-cols-12 lg:gap-10 lg:pb-24 lg:pt-20">
        <div className="lg:col-span-7">
          <p className="rise eyebrow">Abogado en Costa Rica</p>

          <h1
            className="rise mt-5 text-balance font-display text-[2.45rem] font-medium leading-[1.05] tracking-[-0.02em] sm:text-[3.4rem] lg:text-[4.05rem]"
            style={{ animationDelay: "70ms" }}
          >
            Un problema legal,{" "}
            <em className="italic text-primary">explicado con calma</em> y claridad.
          </h1>

          <p
            className="rise mt-6 max-w-xl text-lg leading-relaxed text-muted-foreground"
            style={{ animationDelay: "140ms" }}
          >
            Cuando un despido, una denuncia, una deuda o un conflicto familiar lo toman
            por sorpresa, lo primero es entender qué está pasando y qué opciones existen.
            El Lic. Eliecer Calderón atiende siete áreas del derecho en Costa Rica con un
            trato directo y en lenguaje claro.
          </p>

          <div
            data-hero-cta
            className="rise mt-8 flex flex-col gap-3 sm:flex-row"
            style={{ animationDelay: "210ms" }}
          >
            <CtaLink href={whatsappHref()} target="_blank" rel="noopener noreferrer">
              <WhatsAppIcon className="size-5" />
              Escribir por WhatsApp
            </CtaLink>
            <CtaLink variant="outline" href={site.phoneHref}>
              <Phone className="size-5" aria-hidden="true" />
              Llamar al {site.phoneDisplay}
            </CtaLink>
          </div>

          <p
            className="rise mt-5 text-sm leading-relaxed text-muted-foreground"
            style={{ animationDelay: "280ms" }}
          >
            Atención por WhatsApp y teléfono.
          </p>
        </div>

        <div className="rise lg:col-span-5" style={{ animationDelay: "180ms" }}>
          <LawyerPhoto />
        </div>
      </div>
    </section>
  )
}
