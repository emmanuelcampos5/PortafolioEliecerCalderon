import Link from "next/link"
import { ArrowRight, Check } from "lucide-react"
import { consultationChecklist } from "@/lib/content"

export function Prepare() {
  return (
    <section
      id="preparacion"
      aria-labelledby="preparacion-title"
      className="scroll-mt-24 py-16 sm:py-20 lg:py-24"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <div className="grid gap-10 rounded-3xl border border-border bg-surface p-6 sm:p-10 lg:grid-cols-12 lg:gap-12 lg:p-14">
          <div className="lg:col-span-5">
            <p className="eyebrow">Antes de la consulta</p>
            <h2
              id="preparacion-title"
              className="mt-4 text-balance font-display text-3xl leading-[1.1] tracking-[-0.01em] sm:text-[2.6rem]"
            >
              Cómo prepararse para la primera conversación.
            </h2>
            <p className="mt-5 text-base leading-relaxed text-muted-foreground">
              No necesita saber de leyes ni tener todos los documentos. Con anotar los
              hechos importantes y reunir lo que ya tiene a mano es suficiente para
              empezar.
            </p>
            <Link
              href="/guias/preparar-su-primera-consulta"
              className="mt-6 inline-flex min-h-11 items-center gap-2 rounded-md text-[15px] font-medium text-primary underline underline-offset-4 transition-colors hover:text-accent"
            >
              Leer la guía completa
              <ArrowRight className="size-4" aria-hidden="true" />
            </Link>
          </div>

          <div className="lg:col-span-7">
            <ul className="grid gap-6 sm:grid-cols-2">
              {consultationChecklist.map((item) => (
                <li key={item.title} className="flex gap-3.5">
                  <span
                    aria-hidden="true"
                    className="mt-0.5 inline-flex size-7 shrink-0 items-center justify-center rounded-full bg-primary-soft text-primary"
                  >
                    <Check className="size-4" />
                  </span>
                  <div>
                    <h3 className="font-display text-xl leading-snug">{item.title}</h3>
                    <p className="mt-1.5 text-[15px] leading-relaxed text-muted-foreground">
                      {item.text}
                    </p>
                  </div>
                </li>
              ))}
            </ul>
            <p className="mt-8 border-t border-border pt-6 text-[15px] leading-relaxed text-muted-foreground">
              Si todavía no tiene todos los documentos, escríbase igual: parte del
              trabajo consiste en ordenar lo que ya existe.
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}
