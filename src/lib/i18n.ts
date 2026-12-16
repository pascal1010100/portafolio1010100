import { absoluteUrl } from "@/lib/site"
export type Locale = "en" | "es"
export const localize = <T,>(locale: Locale, en: T, es: T): T => locale === "es" ? es : en
export function localizedPath(locale: Locale, path = "/") {
  return locale === "es" ? `/es${path === "/" ? "" : path.startsWith("/#") ? path.slice(1) : path}` : path
}
export function languageAlternates(locale: Locale, path = "/") {
  return { canonical: absoluteUrl(localizedPath(locale, path)), languages: { en: absoluteUrl(localizedPath("en", path)), es: absoluteUrl(localizedPath("es", path)), "x-default": absoluteUrl(path) } }
}
export const serviceLabel = (locale: Locale, key: string) => locale === "es" ? ({ All:"Todos", Websites:"Sitios web", Applications:"Aplicaciones", Automation:"Automatización", "AI Integration":"Integración de IA" } as Record<string, string>)[key] ?? key : key
