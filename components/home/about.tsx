import Link from "next/link"
import { areas } from "@/lib/content"

export function About() {
  return (
    <section
      id="sobre"
      aria-labelledby="sobre-title"
      className="scroll-mt-24 py-16 sm:py-20 lg:py-24"
    >
      <div className="mx-auto grid max-w-6xl gap-12 px-5 sm:px-8 lg:grid-cols-12 lg:gap-10">
        <div className="lg:col-span-7">
          <p className="eyebrow">Quién le atiende</p>
          <h2
            id="sobre-title"
            className="mt-4 max-w-xl text-balance font-display text-3xl leading-[1.1] tracking-[-0.01em] sm:text-5xl"
          >
            Asesoría legal con ética, rigor y cercanía.
          </h2>
          <p className="mt-5 max-w-xl text-lg leading-relaxed text-muted-foreground">
            El Lic. Eliecer Calderón es Licenciado en Derecho y ejerce como abogado
            independiente en Costa Rica. Atiende asuntos penales, civiles, comerciales,
            administrativos, de familia, laborales y constitucionales.
          </p>

          <blockquote className="mt-9 max-w-2xl border-t border-border pt-8">
            <p className="text-pretty font-display text-[1.35rem] italic leading-[1.5] text-foreground sm:text-[1.6rem]">
              «Con una firme vocación por la justicia, la ética y el servicio a la
              comunidad. A lo largo de mi formación y experiencia, he desarrollado
              habilidades sólidas en el análisis jurídico, la argumentación legal y la
              resolución de conflictos. Mi enfoque combina la rigurosidad académica con
              una visión práctica, orientada a ofrecer soluciones eficientes y justas.»
            </p>
            <footer className="mt-5 text-[13px] font-semibold uppercase tracking-[0.18em] text-muted-foreground">
              Lic. Eliecer Calderón
            </footer>
          </blockquote>
        </div>

        <aside aria-label="Ficha profesional" className="lg:col-span-5">
          <div className="rounded-3xl bg-primary p-7 text-primary-foreground sm:p-8">
            <p className="text-[13px] font-semibold uppercase tracking-[0.18em] text-accent-light">
              Ficha profesional
            </p>

            <div className="mt-6 flex items-center gap-5 sm:gap-6">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="/images/lic-eliecer-calderon-pasaporte.jpg"
                alt="Retrato del Lic. Eliecer Calderón."
                width={280}
                height={360}
                loading="lazy"
                className="aspect-[7/9] w-28 shrink-0 rounded-xl border-2 border-primary-foreground/85 object-cover sm:w-32"
              />
              <dl className="grid min-w-0 gap-5">
                <div>
                  <dt className="text-sm text-primary-foreground/75">Nombre</dt>
                  <dd className="mt-1 text-lg font-medium leading-snug">
                    Lic. Eliecer Calderón
                  </dd>
                </div>
                <div>
                  <dt className="text-sm text-primary-foreground/75">Profesión</dt>
                  <dd className="mt-1 text-lg font-medium leading-snug">
                    Licenciado en Derecho
                  </dd>
                </div>
              </dl>
            </div>

            <div className="mt-8 border-t border-primary-foreground/15 pt-6">
              <p className="text-[13px] font-semibold uppercase tracking-[0.18em] text-accent-light">
                Áreas
              </p>
              <ul className="mt-3.5 flex flex-wrap gap-2">
                {areas.map((area) => (
                  <li key={area.slug}>
                    <Link
                      href={`/areas/${area.slug}`}
                      className="inline-flex min-h-10 items-center rounded-full border border-primary-foreground/30 px-3.5 text-sm transition-colors hover:border-primary-foreground/70 hover:bg-primary-foreground/10 focus-visible:outline-primary-foreground"
                    >
                      {area.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </aside>
      </div>
    </section>
  )
}
