"use client"
import Link from "next/link"
import { usePathname } from "next/navigation"
import { localizedPath, type Locale } from "@/lib/i18n"
import { rememberLanguageScroll } from "@/lib/language-scroll"
import styles from "@/app/lab/continuum-hero/ContinuumHome.module.css"
export function LanguageSwitch({locale}:{locale: Locale}) {
  const pathname = usePathname()
  const other = locale === "es" ? "en" : "es"
  const path = locale === "es" ? pathname.replace(/^\/es(?=\/|$)/, "") || "/" : pathname.startsWith("/lab/") ? "/" : pathname
  const href = localizedPath(other, path)
  return <Link className={styles.languageSwitch} href={href} scroll={false} onNavigate={event=>{
    event.preventDefault()
    const selected = /^\/(?:es\/)?projects$/.test(pathname) ? document.querySelector<HTMLElement>("[data-archive-stage]")?.dataset.project : undefined
    const target = selected ? href+"#project-"+selected : href
    rememberLanguageScroll(target)
    window.location.assign(target)
  }} hrefLang={other} lang={other} aria-label={other === "es" ? "Cambiar a español" : "Switch to English"} data-continuum-action="quiet">{other.toUpperCase()}</Link>
}
