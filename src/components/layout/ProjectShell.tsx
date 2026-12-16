"use client"
import { localize, localizedPath, type Locale } from "@/lib/i18n"

import { useEffect, useRef, useState } from "react"
import type { ReactNode } from "react"
import { Menu, X } from "lucide-react"
import Link from "next/link"
import { LanguageSwitch } from "./LanguageSwitch"
import styles from "@/app/lab/continuum-hero/ContinuumHome.module.css"

type ProjectShellProps = { children: ReactNode; activePage?: "work" | "hiring"; locale?: Locale }

export function ProjectShell({ children, activePage = "work", locale = "en" }: ProjectShellProps) {
  const t = (en: string, es: string) => localize(locale, en, es)
  const [open,setOpen]=useState(false)
  const toggle=useRef<HTMLButtonElement>(null)
  useEffect(()=>{
    if(!open)return
    const key=(event:KeyboardEvent)=>{if(event.key==="Escape"){setOpen(false);toggle.current?.focus()}}
    document.addEventListener("keydown",key)
    return()=>document.removeEventListener("keydown",key)
  },[open])
  const links=[{href:localizedPath(locale,"/#expertise"),label:t("Services","Servicios")},{href:localizedPath(locale,"/projects"),label:t("Work","Proyectos"),active:activePage==="work"},{href:localizedPath(locale,"/hiring"),label:t("Hiring","Contratación"),active:activePage==="hiring"},{href:localizedPath(locale,"/#contact"),label:t("Contact","Contacto")}]
  return (
    <div className={styles.portfolio+" min-h-screen bg-[#030609] text-[#edf4f7]"}>
      <a href="#main-content" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[60] focus:bg-cyan-50 focus:px-4 focus:py-3 focus:text-[#030609]">{t("Skip to main content", "Saltar al contenido principal")}</a>
      <div className={styles.navigationSpace} aria-hidden="true"/>
      <header className={styles.navigation}>
        <div className={styles.navigationInner}>
          <Link href={localizedPath(locale,"/")} aria-label={t("Pascal.dev home", "Inicio de Pascal.dev")} className={styles.brand}>pascal<span>.</span>dev</Link>
          <nav className={styles.navigationLinks} aria-label={t("Primary navigation", "Navegación principal")}>
            <Link href={localizedPath(locale,"/#expertise")} data-continuum-action="nav" className={styles.navigationLink}>{t("Services", "Servicios")}</Link>
            <Link href={localizedPath(locale,"/projects")} data-continuum-action="nav" className={styles.navigationLink} aria-current={activePage==="work"?"page":undefined}>{t("Work", "Proyectos")}</Link>
            {activePage==="hiring"&&<Link href={localizedPath(locale,"/hiring")} data-continuum-action="nav" className={styles.navigationLink} aria-current="page">{t("Hiring", "Contratación")}</Link>}
            <Link href={localizedPath(locale,"/#contact")} data-continuum-action="nav" className={styles.navigationLink}>{t("Contact", "Contacto")}</Link>
          <LanguageSwitch locale={locale}/></nav>
          <button ref={toggle} type="button" className={styles.submenuToggle} aria-label={open?t("Close menu","Cerrar menú"):t("Open menu","Abrir menú")} aria-expanded={open} aria-controls="secondary-mobile-menu" onClick={()=>setOpen(v=>!v)}>{open?<X size={20}/>:<Menu size={20}/>}</button>
        </div>
        {open&&<nav id="secondary-mobile-menu" aria-label={t("Mobile navigation", "Navegación móvil")} className={styles.submenu}>
          {links.map(link=><Link key={link.href} href={link.href} aria-current={link.active?"page":undefined} onClick={()=>setOpen(false)}>{link.label}</Link>)}
        </nav>}
      </header>
      {children}
      <footer aria-label={t("Footer", "Pie de página")} className="mx-auto flex w-[88%] max-w-[1440px] flex-wrap items-center justify-between gap-5 border-t border-white/15 py-8 text-xs text-[#a0b5bf]">
        <span>{t("Pascal.dev — Independent digital studio", "Pascal.dev — Estudio digital independiente")}</span>
        <Link href={localizedPath(locale,"/")} data-continuum-action="quiet" className="inline-flex min-h-11 items-center">{t("Home", "Inicio")}</Link>
        <Link href={localizedPath(locale,"/#philosophy")} data-continuum-action="quiet" className="inline-flex min-h-11 items-center">{t("How I work", "Cómo trabajo")}</Link>
        <Link href={localizedPath(locale,"/hiring")} data-continuum-action="quiet" className="inline-flex min-h-11 items-center" aria-current={activePage==="hiring"?"page":undefined}>{t("Hiring", "Contratación")}</Link>
        <a href="https://www.linkedin.com/in/josema-aguilar-dev" target="_blank" rel="noopener noreferrer" data-continuum-action="quiet" className="inline-flex min-h-11 items-center">LinkedIn ↗</a>
      </footer>
    </div>
  )
}
