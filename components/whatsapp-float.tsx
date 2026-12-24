"use client"

import { useEffect, useState } from "react"
import { WhatsAppIcon } from "@/components/whatsapp-icon"
import { whatsappHref } from "@/lib/site"
import { cn } from "@/lib/utils"

export function WhatsAppFloat() {
  const [inlineCtaVisible, setInlineCtaVisible] = useState(false)

  // Mientras el botón principal de la portada está en pantalla, el acceso
  // flotante se oculta para no taparlo en pantallas pequeñas.
  useEffect(() => {
    const target = document.querySelector("[data-hero-cta]")
    if (!target || typeof IntersectionObserver === "undefined") return

    const observer = new IntersectionObserver(
      ([entry]) => setInlineCtaVisible(entry.isIntersecting),
      { threshold: 0.35, rootMargin: "-72px 0px 0px 0px" },
    )
    observer.observe(target)
    return () => observer.disconnect()
  }, [])

  return (
    <a
      href={whatsappHref()}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Escribir por WhatsApp al Lic. Eliecer Calderón"
      aria-hidden={inlineCtaVisible || undefined}
      tabIndex={inlineCtaVisible ? -1 : undefined}
      title="Escribir por WhatsApp"
      className={cn(
        "fixed bottom-[max(1.25rem,env(safe-area-inset-bottom))] right-5 z-30 inline-flex size-14 items-center justify-center rounded-full bg-primary text-primary-foreground shadow-lg ring-2 ring-primary-foreground transition-all duration-300 hover:bg-primary-hover focus-visible:outline-primary-foreground motion-safe:hover:scale-[1.04] motion-reduce:transition-none sm:right-7",
        inlineCtaVisible
          ? "pointer-events-none translate-y-3 opacity-0"
          : "translate-y-0 opacity-100",
      )}
    >
      <WhatsAppIcon className="size-7" />
    </a>
  )
}
