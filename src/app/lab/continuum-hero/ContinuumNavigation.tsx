"use client"
import { localize, type Locale } from "@/lib/i18n"

import Link from "next/link"
import { LanguageSwitch } from "@/components/layout/LanguageSwitch"
import { useEffect, useState } from "react"
import styles from "./ContinuumHome.module.css"

const chapters = [
  {id:"expertise",label:"Services"},
  {id:"selected-work",label:"Work"},
  {id:"contact",label:"Contact"},
] as const

export default function ContinuumNavigation({locale = "en"}: {locale?: Locale}){
  const t = (en: string, es: string) => localize(locale, en, es)
  const [active,setActive]=useState("")
  const [scrolled,setScrolled]=useState(false)
  useEffect(()=>{
    let frame=0
    const sections=chapters.map(chapter=>({id:chapter.id,element:document.getElementById(chapter.id)}))
    const update=()=>{
      frame=0
      const line=Math.min(window.innerHeight*.42,280)
      let next=""
      for(const {id,element} of sections){
        if(element && element.getBoundingClientRect().top<=line)next=id
      }
      setActive(next)
      setScrolled(window.scrollY>20)
    }
    const queue=()=>{if(!frame)frame=requestAnimationFrame(update)}
    update()
    window.addEventListener("scroll",queue,{passive:true})
    window.addEventListener("resize",queue)
    return ()=>{window.removeEventListener("scroll",queue);window.removeEventListener("resize",queue);if(frame)cancelAnimationFrame(frame)}
  },[])
  return <>
    <div className={`${styles.navigationSpace} ${styles.heroNavigationSpace}`} aria-hidden="true"/>
    <header className={styles.navigation} data-scrolled={scrolled?"true":"false"}>
    <div className={styles.navigationInner}>
      <Link href="#top" data-continuum-action="quiet" aria-label="pascal.dev" className={styles.brand}>pascal<span>.</span>dev</Link>
      <nav className={styles.navigationLinks} aria-label={t("Main navigation", "Navegación principal")}>
        {chapters.map(({id,label},index)=><Link key={id} href={"#"+id} aria-current={active===id?"location":undefined} data-continuum-action="nav" className={styles.navigationLink}>{locale === "es" ? ["Servicios","Proyectos","Contacto"][index] : label}</Link>)}
      <LanguageSwitch locale={locale}/></nav>
    </div>
  </header>
  </>
}
