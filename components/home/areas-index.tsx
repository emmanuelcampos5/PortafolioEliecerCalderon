import Link from "next/link"
import { ArrowRight } from "lucide-react"
import { areas } from "@/lib/content"

export function AreasIndex() {
  return (
    <section
      id="areas"
      aria-labelledby="areas-title"
      className="scroll-mt-24 py-16 sm:py-20 lg:py-24"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <div className="grid gap-10 lg:grid-cols-12 lg:gap-8">
          <div className="lg:col-span-4">
            <p className="eyebrow">Áreas de práctica</p>
            <h2
              id="areas-title"
              className="mt-4 text-balance font-display text-3xl leading-[1.1] tracking-[-0.01em] sm:text-5xl"
            >
              Siete áreas, un mismo enfoque.
            </h2>
            <p className="mt-5 text-lg leading-relaxed text-muted-foreground">
              Cada asunto empieza por entender bien los hechos. Elija el área que más se
              acerque a su situación para ver casos frecuentes y qué documentos conviene
              reunir.
            </p>
            <p className="mt-4 text-[15px] leading-relaxed text-muted-foreground">
              Si no está seguro, use el{" "}
              <a
                href="#orientador"
                className="font-medium text-primary underline underline-offset-4 hover:text-accent"
              >
                orientador
              </a>{" "}
              o escriba directamente por WhatsApp.
            </p>
          </div>

          <div className="lg:col-span-8">
            <ul className="border-t border-border">
              {areas.map((area) => (
                <li key={area.slug} className="border-b border-border">
                  <Link
                    href={`/areas/${area.slug}`}
                    className="group grid gap-2 rounded-xl px-3 py-6 transition-colors hover:bg-primary-soft/70 sm:grid-cols-[13rem_1fr_auto] sm:items-center sm:gap-6 sm:px-5"
                  >
                    <h3 className="font-display text-2xl font-medium leading-none sm:text-[1.7rem]">
                      {area.name}
                    </h3>
                    <p className="text-[15px] leading-relaxed text-muted-foreground">
                      {area.summary}
                    </p>
                    <span className="inline-flex items-center gap-2 text-[15px] font-medium text-primary">
                      Ver detalle
                      <ArrowRight
                        className="size-4 transition-transform duration-200 group-hover:translate-x-1"
                        aria-hidden="true"
                      />
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  )
}
