"use client"
import Link from "next/link"
import { usePathname } from "next/navigation"
import { localizedPath, type Locale } from "@/lib/i18n"
import styles from "@/app/lab/continuum-hero/ContinuumHome.module.css"
export function LanguageSwitch({locale}:{locale: Locale}) {
  const pathname = usePathname()
  const other = locale === "es" ? "en" : "es"
  const path = locale === "es" ? pathname.replace(/^\/es(?=\/|$)/, "") || "/" : pathname.startsWith("/lab/") ? "/" : pathname
  return <Link className={styles.languageSwitch} href={localizedPath(other, path)} hrefLang={other} lang={other} aria-label={other === "es" ? "Cambiar a español" : "Switch to English"} data-continuum-action="quiet">{other.toUpperCase()}</Link>
}
