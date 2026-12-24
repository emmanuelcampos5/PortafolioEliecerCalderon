import Link from "next/link"
import { ReviewBadge } from "@/components/markers"
import { site, whatsappHref } from "@/lib/site"

const footerSections = [
  { href: "/#inicio", label: "Inicio" },
  { href: "/#orientador", label: "Orientador" },
  { href: "/#areas", label: "Áreas de práctica" },
  { href: "/#proceso", label: "Cómo es el proceso" },
  { href: "/guias", label: "Guías" },
  { href: "/#preguntas", label: "Preguntas frecuentes" },
  { href: "/#contacto", label: "Contacto" },
]

const focusDark = "focus-visible:outline-primary-foreground"
const linkClass = `rounded-sm underline-offset-4 transition-colors hover:text-accent-light hover:underline ${focusDark}`

export function SiteFooter() {
  const year = new Date().getFullYear()

  return (
    <footer className="bg-ink text-ink-foreground">
      <div className="mx-auto max-w-6xl px-5 pb-28 pt-16 sm:px-8 sm:pb-14 sm:pt-20">
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-8">
          <div className="lg:col-span-5">
            <p className="font-display text-3xl font-semibold leading-none">
              Eliecer Calderón
            </p>
            <p className="mt-2.5 text-[13px] font-medium uppercase tracking-[0.18em] text-ink-muted">
              Licenciado en Derecho · Costa Rica
            </p>
            <p className="mt-5 max-w-sm text-base leading-relaxed text-ink-muted">
              {site.phrase}
            </p>
          </div>

          <nav aria-label="Secciones del sitio" className="lg:col-span-3">
            <h2 className="text-[13px] font-semibold uppercase tracking-[0.18em] text-ink-muted">
              Secciones
            </h2>
            <ul className="mt-4 grid grid-cols-2 gap-x-6 gap-y-2.5 text-[15px] lg:grid-cols-1">
              {footerSections.map((item) => (
                <li key={item.href}>
                  <Link href={item.href} className={linkClass}>
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <div className="lg:col-span-4">
            <h2 className="text-[13px] font-semibold uppercase tracking-[0.18em] text-ink-muted">
              Contacto
            </h2>
            <ul className="mt-4 grid gap-2.5 text-[15px]">
              <li>
                <a
                  href={whatsappHref()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={linkClass}
                >
                  WhatsApp: {site.phoneDisplay}
                </a>
              </li>
              <li>
                <a href={site.phoneHref} className={linkClass}>
                  Llamar: {site.phoneDisplay}
                </a>
              </li>
              {site.emails.map((email) => (
                <li key={email}>
                  <a href={`mailto:${email}`} className={`${linkClass} break-all`}>
                    {email}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-14 border-t border-primary-foreground/15 pt-6 text-sm leading-relaxed text-ink-muted">
          <p>
            La información de este sitio es de carácter general y no sustituye una
            consulta legal.{" "}
            <ReviewBadge tone="dark" className="ml-0.5 align-middle" />
          </p>
          <div className="mt-5 flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
            <p>© {year} Eliecer Calderón. Todos los derechos reservados.</p>
            <p>{site.credit}</p>
          </div>
        </div>
      </div>
    </footer>
  )
}
