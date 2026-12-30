import { Clock, Mail, Phone } from "lucide-react"
import { ContactForm } from "@/components/contact-form"
import { CtaLink } from "@/components/cta-link"
import { WhatsAppIcon } from "@/components/whatsapp-icon"
import { site, whatsappHref } from "@/lib/site"

const darkLinkClass =
  "rounded-sm underline underline-offset-4 transition-colors hover:text-accent-light focus-visible:outline-primary-foreground"

export function Contact() {
  return (
    <section
      id="contacto"
      aria-labelledby="contacto-title"
      className="scroll-mt-24 bg-primary text-primary-foreground"
    >
      <div className="mx-auto max-w-6xl px-5 py-16 sm:px-8 sm:py-20 lg:py-28">
        <div className="grid gap-10 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-5">
            <p className="eyebrow eyebrow-dark">Contacto</p>
            <h2
              id="contacto-title"
              className="mt-4 text-balance font-display text-3xl leading-[1.08] tracking-[-0.01em] sm:text-5xl"
            >
              Cuénteme qué le está pasando.
            </h2>
            <p className="mt-5 text-lg leading-relaxed text-primary-foreground/80">
              El primer paso es sencillo. Escriba un mensaje con lo esencial —qué
              ocurrió, cuándo y qué necesita resolver— y desde ahí se define el siguiente
              paso.
            </p>

            <div className="mt-8 grid gap-3 sm:max-w-sm">
              <CtaLink
                variant="light"
                href={whatsappHref()}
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

            <div className="mt-10 grid gap-6 text-[15px]">
              <div className="flex items-start gap-3.5">
                <Mail className="mt-1 size-5 shrink-0 text-accent-light" aria-hidden="true" />
                <div>
                  <p className="text-primary-foreground/75">Correo electrónico</p>
                  <div className="mt-1.5 grid gap-1.5">
                    {site.emails.map((email) => (
                      <a key={email} href={`mailto:${email}`} className={`${darkLinkClass} break-all`}>
                        {email}
                      </a>
                    ))}
                  </div>
                </div>
              </div>

              <div className="flex items-start gap-3.5">
                <Clock className="mt-1 size-5 shrink-0 text-accent-light" aria-hidden="true" />
                <div>
                  <p className="text-primary-foreground/75">Horario de atención</p>
                  <p className="mt-1.5 leading-relaxed">
                    No tengo un horario fijo: respondo su consulta apenas tengo un
                    espacio. Podemos coordinar una reunión presencial o virtual.
                  </p>
                </div>
              </div>
            </div>

            <p className="mt-8 text-[15px] leading-relaxed text-primary-foreground/80">
              <strong className="font-semibold text-primary-foreground">Urgencia:</strong>{" "}
              si hay peligro inmediato, llame al 911.
            </p>
          </div>

          <div className="lg:col-span-7">
            <ContactForm />
          </div>
        </div>
      </div>
    </section>
  )
}
