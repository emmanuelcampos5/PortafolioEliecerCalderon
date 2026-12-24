"use client"

import { useEffect, useRef, useState } from "react"
import Link from "next/link"
import { Menu, Phone, X } from "lucide-react"
import { CtaLink } from "@/components/cta-link"
import { WhatsAppIcon } from "@/components/whatsapp-icon"
import { site, whatsappHref } from "@/lib/site"

const navItems = [
  { href: "/#orientador", label: "Orientador" },
  { href: "/#areas", label: "Áreas" },
  { href: "/#proceso", label: "Proceso" },
  { href: "/#guias", label: "Guías" },
  { href: "/#preguntas", label: "Preguntas" },
]

export function SiteHeader() {
  const [open, setOpen] = useState(false)
  const toggleRef = useRef<HTMLButtonElement>(null)
  const firstLinkRef = useRef<HTMLAnchorElement>(null)

  useEffect(() => {
    if (!open) return

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setOpen(false)
        toggleRef.current?.focus()
      }
    }

    document.addEventListener("keydown", onKeyDown)
    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = "hidden"
    firstLinkRef.current?.focus()

    return () => {
      document.removeEventListener("keydown", onKeyDown)
      document.body.style.overflow = previousOverflow
    }
  }, [open])

  return (
    <>
    <header className="sticky top-0 z-40 border-b border-border bg-background/92 backdrop-blur-md">
      <div className="mx-auto flex h-17 max-w-6xl items-center justify-between gap-4 px-5 sm:px-8">
        <Link
          href="/"
          className="flex items-baseline gap-2.5 rounded-md"
          aria-label="Lic. Eliecer Calderón, ir al inicio"
          onClick={() => setOpen(false)}
        >
          <span className="font-display text-[1.35rem] font-semibold leading-none tracking-[-0.01em] sm:text-2xl">
            Eliecer Calderón
          </span>
          <span className="hidden text-[13px] font-medium uppercase tracking-[0.16em] text-muted-foreground md:inline">
            Abogado
          </span>
        </Link>

        <nav aria-label="Navegación principal" className="hidden lg:block">
          <ul className="flex items-center gap-0.5">
            {navItems.map((item) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  className="inline-flex min-h-11 items-center rounded-lg px-3 text-[15px] text-foreground/85 transition-colors hover:bg-primary-soft hover:text-foreground"
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div className="hidden lg:block">
          <CtaLink
            href={whatsappHref()}
            target="_blank"
            rel="noopener noreferrer"
            size="sm"
          >
            <WhatsAppIcon className="size-4.5" />
            Escribir por WhatsApp
          </CtaLink>
        </div>

        <div className="flex items-center gap-1 lg:hidden">
          <a
            href={whatsappHref()}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Escribir por WhatsApp"
            className="inline-flex size-11 items-center justify-center rounded-full text-primary transition-colors hover:bg-primary-soft"
          >
            <WhatsAppIcon className="size-6" />
          </a>
          <button
            ref={toggleRef}
            type="button"
            aria-expanded={open}
            aria-controls="menu-movil"
            aria-label={open ? "Cerrar menú" : "Abrir menú"}
            onClick={() => setOpen((value) => !value)}
            className="inline-flex size-11 items-center justify-center rounded-full text-foreground transition-colors hover:bg-primary-soft"
          >
            {open ? (
              <X className="size-6" aria-hidden="true" />
            ) : (
              <Menu className="size-6" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>
    </header>

      {open ? (
        <div
          id="menu-movil"
          className="fixed inset-x-0 bottom-0 top-17 z-40 overflow-y-auto border-t border-border bg-background px-5 pb-10 pt-5 sm:px-8 lg:hidden"
        >
          <nav aria-label="Menú móvil">
            <ul className="grid">
              {navItems.map((item, index) => (
                <li key={item.href} className="border-b border-border">
                  <Link
                    ref={index === 0 ? firstLinkRef : undefined}
                    href={item.href}
                    onClick={() => setOpen(false)}
                    className="flex items-center justify-between py-4 font-display text-[1.7rem] leading-tight text-foreground transition-colors hover:text-primary"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <div className="mt-7 grid gap-3">
            <CtaLink
              href={whatsappHref()}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => setOpen(false)}
            >
              <WhatsAppIcon className="size-5" />
              Escribir por WhatsApp
            </CtaLink>
            <CtaLink
              variant="outline"
              href={site.phoneHref}
              onClick={() => setOpen(false)}
            >
              <Phone className="size-5" aria-hidden="true" />
              Llamar al {site.phoneDisplay}
            </CtaLink>
          </div>

          <p className="mt-5 text-sm leading-relaxed text-muted-foreground">
            También puede volver al inicio y usar el orientador para saber por dónde
            empezar.
          </p>
        </div>
      ) : null}
    </>
  )
}
