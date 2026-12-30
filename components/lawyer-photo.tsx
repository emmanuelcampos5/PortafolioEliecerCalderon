"use client"

import { useEffect, useRef, useState } from "react"
import { cn } from "@/lib/utils"

// La fotografía debe colocarse en public/images/lic-eliecer-calderon.jpg.
// Ajuste PHOTO_POSITION si hace falta centrar mejor el rostro (formato 4:5).
const PHOTO_SRC = "/images/lic-eliecer-calderon.jpg"
const PHOTO_POSITION = "50% 22%"

type PhotoStatus = "loading" | "loaded" | "error"

export function LawyerPhoto() {
  const [status, setStatus] = useState<PhotoStatus>("loading")
  const imgRef = useRef<HTMLImageElement>(null)
  const showFallback = status !== "loaded"

  // Si la imagen falla antes de la hidratación, onError no alcanza a escucharse.
  useEffect(() => {
    const img = imgRef.current
    if (!img?.complete) return
    setStatus(img.naturalWidth > 0 ? "loaded" : "error")
  }, [])

  return (
    <figure className="relative mx-auto w-full max-w-sm lg:mx-0 lg:ml-auto lg:max-w-none">
      <div
        aria-hidden="true"
        className="absolute -right-2.5 bottom-10 left-8 top-5 rounded-[1.75rem] bg-primary-soft sm:-right-3.5"
      />

      <div className="relative overflow-hidden rounded-[1.75rem] bg-primary">
        <div className="relative aspect-[4/5] w-full">
          <div
            className={cn(
              "absolute inset-0 flex flex-col items-center justify-center px-8 pb-28 text-center text-primary-foreground transition-opacity duration-500",
              !showFallback && "opacity-0",
            )}
            aria-hidden={!showFallback}
          >
            <span
              aria-hidden="true"
              className="font-display text-8xl leading-none tracking-[-0.03em]"
            >
              EC
            </span>
            <span aria-hidden="true" className="mt-5 h-px w-12 bg-accent-light" />
            {status === "error" ? (
              <>
                <p className="mt-5 max-w-[17rem] text-balance font-display text-lg leading-snug text-primary-foreground/90">
                  Espacio reservado para la fotografía del Lic. Calderón.
                </p>
                <span className="mt-4 inline-flex items-center rounded-lg border border-dashed border-primary-foreground/55 px-2.5 py-1 text-[13px] font-medium text-primary-foreground/90">
                  [Pendiente: fotografía]
                </span>
              </>
            ) : null}
          </div>

          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            ref={imgRef}
            src={PHOTO_SRC}
            alt="El Lic. Eliecer Calderón, de pie y de traje, con unos documentos en la mano."
            width={800}
            height={1000}
            fetchPriority="high"
            onLoad={() => setStatus("loaded")}
            onError={() => setStatus("error")}
            className={cn(
              "absolute inset-0 size-full object-cover transition-opacity duration-700",
              status === "loaded" ? "opacity-100" : "opacity-0",
            )}
            style={{ objectPosition: PHOTO_POSITION }}
          />
        </div>

        <figcaption className="pointer-events-none absolute inset-x-3 bottom-3 sm:inset-x-4 sm:bottom-4">
          <div className="rounded-2xl border border-border/70 bg-background/95 px-4 py-3 backdrop-blur-sm">
            <span className="block text-[13px] font-semibold uppercase tracking-[0.18em] text-accent">
              Costa Rica
            </span>
            <span className="mt-1 block font-display text-xl font-semibold leading-tight text-foreground">
              Lic. Eliecer Calderón
            </span>
            <span className="block text-sm text-muted-foreground">
              Licenciado en Derecho
            </span>
          </div>
        </figcaption>
      </div>
    </figure>
  )
}
