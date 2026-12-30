import { CtaLink } from "@/components/cta-link"
import { WhatsAppIcon } from "@/components/whatsapp-icon"
import { whatsappHref } from "@/lib/site"

export default function NotFound() {
  return (
    <main
      id="contenido"
      className="mx-auto flex min-h-[60vh] max-w-2xl flex-col items-start justify-center px-5 py-20 sm:px-8"
    >
      <p className="eyebrow">Error 404</p>
      <h1 className="mt-4 text-balance font-display text-4xl leading-[1.07] tracking-[-0.02em] sm:text-5xl">
        No encontramos esa página.
      </h1>
      <p className="mt-5 text-lg leading-relaxed text-muted-foreground">
        Puede volver al inicio, revisar las áreas de práctica o escribir directamente al
        Lic. Calderón para contarle su situación.
      </p>
      <div className="mt-8 flex flex-col gap-3 sm:flex-row">
        <CtaLink href="/">Volver al inicio</CtaLink>
        <CtaLink
          variant="outline"
          href={whatsappHref()}
          target="_blank"
          rel="noopener noreferrer"
        >
          <WhatsAppIcon className="size-5" />
          Escribir por WhatsApp
        </CtaLink>
      </div>
    </main>
  )
}
