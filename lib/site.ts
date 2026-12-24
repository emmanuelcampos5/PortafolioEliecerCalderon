export const site = {
  name: "Eliecer Calderón",
  fullName: "Lic. Eliecer Calderón",
  degree: "Licenciado en Derecho",
  phoneDisplay: "+506 8823 5433",
  phoneHref: "tel:+50688235433",
  whatsappBase: "https://wa.me/50688235433",
  emails: ["Elicalperez@yahoo.es", "eli.ema.mary@gmail.com"],
  phrase:
    "Asesoría legal con ética, rigor y cercanía, orientada a soluciones eficientes y justas.",
  credit: "Sitio creado por Emmanuel Campos",
} as const

export const defaultWhatsAppMessage =
  "Hola, Lic. Calderón. Me gustaría recibir orientación sobre un caso legal."

export function whatsappHref(message: string = defaultWhatsAppMessage) {
  return `${site.whatsappBase}?text=${encodeURIComponent(message)}`
}

export function siteUrl() {
  if (process.env.NEXT_PUBLIC_SITE_URL) {
    return process.env.NEXT_PUBLIC_SITE_URL.replace(/\/$/, "")
  }
  if (process.env.VERCEL_PROJECT_PRODUCTION_URL) {
    return `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
  }
  return "http://localhost:3000"
}
