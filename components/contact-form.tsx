"use client"

import { useId, useMemo, useState } from "react"
import { ChevronDown } from "lucide-react"
import { CtaLink } from "@/components/cta-link"
import { WhatsAppIcon } from "@/components/whatsapp-icon"
import { areas } from "@/lib/content"
import { whatsappHref } from "@/lib/site"

const MAX_MESSAGE = 400
const UNSure = "__unsure"

const fieldClass =
  "w-full rounded-xl border border-input bg-field px-4 py-3 text-base text-foreground placeholder:text-muted-foreground transition-colors hover:border-primary/70 focus-visible:border-primary"

export function ContactForm() {
  const id = useId()
  const [name, setName] = useState("")
  const [topic, setTopic] = useState("")
  const [message, setMessage] = useState("")

  const href = useMemo(() => {
    const lines = ["Hola, Lic. Calderón."]

    if (name.trim()) {
      lines.push(`Mi nombre es ${name.trim()}.`)
    }

    if (topic === UNSure) {
      lines.push("Tengo un problema legal y no sé bien en qué área ubicarlo.")
    } else if (topic) {
      const area = areas.find((item) => item.slug === topic)
      if (area) lines.push(`Necesito orientación sobre un asunto de ${area.topicPhrase}.`)
    } else {
      lines.push("Me gustaría recibir orientación sobre un caso legal.")
    }

    if (message.trim()) {
      lines.push("", message.trim())
    }

    return whatsappHref(lines.join("\n"))
  }, [name, topic, message])

  return (
    <div className="rounded-3xl bg-surface p-6 text-foreground shadow-xl sm:p-8">
      <h3 className="font-display text-2xl font-medium leading-tight">
        Arme su mensaje
      </h3>
      <p className="mt-2 text-[15px] leading-relaxed text-muted-foreground">
        Elija un área, escriba una idea general y abra WhatsApp con el texto ya
        preparado.
      </p>

      <div className="mt-6 grid gap-5">
        <div className="grid gap-2">
          <label htmlFor={`${id}-name`} className="text-[15px] font-medium">
            Su nombre
            <span className="font-normal text-muted-foreground">{" (opcional)"}</span>
          </label>
          <input
            id={`${id}-name`}
            type="text"
            autoComplete="given-name"
            maxLength={60}
            value={name}
            onChange={(event) => setName(event.target.value)}
            placeholder="Cómo prefiere que le llamen"
            className={fieldClass}
          />
        </div>

        <div className="grid gap-2">
          <label htmlFor={`${id}-topic`} className="text-[15px] font-medium">
            ¿Sobre qué necesita orientación?
            <span className="font-normal text-muted-foreground">{" (opcional)"}</span>
          </label>
          <div className="relative">
            <select
              id={`${id}-topic`}
              value={topic}
              onChange={(event) => setTopic(event.target.value)}
              className={`${fieldClass} appearance-none pr-11`}
            >
              <option value="">Elija un área</option>
              {areas.map((area) => (
                <option key={area.slug} value={area.slug}>
                  {area.name}
                </option>
              ))}
              <option value={UNSure}>Aún no estoy seguro</option>
            </select>
            <ChevronDown
              className="pointer-events-none absolute right-4 top-1/2 size-4 -translate-y-1/2 text-muted-foreground"
              aria-hidden="true"
            />
          </div>
        </div>

        <div className="grid gap-2">
          <div className="flex items-baseline justify-between gap-4">
            <label htmlFor={`${id}-message`} className="text-[15px] font-medium">
              Cuéntenos brevemente
              <span className="font-normal text-muted-foreground">{" (opcional)"}</span>
            </label>
            <span
              aria-hidden="true"
              className="text-[13px] tabular-nums text-muted-foreground"
            >
              {message.length}/{MAX_MESSAGE}
            </span>
          </div>
          <textarea
            id={`${id}-message`}
            rows={4}
            maxLength={MAX_MESSAGE}
            value={message}
            onChange={(event) => setMessage(event.target.value)}
            placeholder="Ejemplo: Me despidieron el 12 de mayo y no me han pagado el aguinaldo."
            className={`${fieldClass} resize-y leading-relaxed`}
          />
          <p className="text-sm leading-relaxed text-muted-foreground">
            Escriba solo lo esencial para dar una idea general. No incluya números de
            identificación, contraseñas ni información sensible.
          </p>
        </div>
      </div>

      <div className="mt-7 grid gap-3">
        <CtaLink
          href={href}
          target="_blank"
          rel="noopener noreferrer"
          className="w-full"
        >
          <WhatsAppIcon className="size-5" />
          Abrir WhatsApp con este mensaje
        </CtaLink>
        <p className="text-sm leading-relaxed text-muted-foreground">
          Este formulario no envía ni guarda datos: solo prepara el texto y abre
          WhatsApp en una pestaña nueva. Puede revisar y editar el mensaje antes de
          enviarlo.
        </p>
      </div>
    </div>
  )
}
