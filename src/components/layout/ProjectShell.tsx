"use client"
import { useEffect, useRef, useState } from "react"
import type { ReactNode } from "react"
import { Menu, X } from "lucide-react"
import Link from "next/link"
import styles from "@/app/lab/continuum-hero/ContinuumHome.module.css"

type ProjectShellProps = { children: ReactNode; activePage?: "work" | "hiring" }

export function ProjectShell({ children, activePage = "work" }: ProjectShellProps) {
  const [open,setOpen]=useState(false)
  const toggle=useRef<HTMLButtonElement>(null)
  useEffect(()=>{
    if(!open)return
    const key=(event:KeyboardEvent)=>{if(event.key==="Escape"){setOpen(false);toggle.current?.focus()}}
    document.addEventListener("keydown",key)
    return()=>document.removeEventListener("keydown",key)
  },[open])
  const links=[{href:"/#expertise",label:"Services"},{href:"/projects",label:"Work",active:activePage==="work"},{href:"/hiring",label:"Hiring",active:activePage==="hiring"},{href:"/#contact",label:"Contact"}]
  return (
    <div className={styles.portfolio+" min-h-screen bg-[#030609] text-[#edf4f7]"}>
      <a href="#main-content" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[60] focus:bg-cyan-50 focus:px-4 focus:py-3 focus:text-[#030609]">Skip to main content</a>
      <div className={styles.navigationSpace} aria-hidden="true"/>
      <header className={styles.navigation}>
        <div className={styles.navigationInner}>
          <Link href="/" aria-label="Pascal.dev home" className={styles.brand}>pascal<span>.</span>dev</Link>
          <nav className={styles.navigationLinks} aria-label="Primary navigation">
            <Link href="/#expertise" data-continuum-action="nav" className={styles.navigationLink}>Services</Link>
            <Link href="/projects" data-continuum-action="nav" className={styles.navigationLink} aria-current={activePage==="work"?"page":undefined}>Work</Link>
            {activePage==="hiring"&&<Link href="/hiring" data-continuum-action="nav" className={styles.navigationLink} aria-current="page">Hiring</Link>}
            <Link href="/#contact" data-continuum-action="nav" className={styles.navigationLink}>Contact</Link>
          </nav>
          <button ref={toggle} type="button" className={styles.submenuToggle} aria-label={open?"Close menu":"Open menu"} aria-expanded={open} aria-controls="secondary-mobile-menu" onClick={()=>setOpen(v=>!v)}>{open?<X size={20}/>:<Menu size={20}/>}</button>
        </div>
        {open&&<nav id="secondary-mobile-menu" aria-label="Mobile navigation" className={styles.submenu}>
          {links.map(link=><Link key={link.href} href={link.href} aria-current={link.active?"page":undefined} onClick={()=>setOpen(false)}>{link.label}</Link>)}
        </nav>}
      </header>
      {children}
      <footer aria-label="Footer" className="mx-auto flex w-[88%] max-w-[1440px] flex-wrap items-center justify-between gap-5 border-t border-white/15 py-8 text-xs text-[#a0b5bf]">
        <span>Pascal.dev — Independent digital studio</span>
        <Link href="/" data-continuum-action="quiet" className="inline-flex min-h-11 items-center">Home</Link>
        <Link href="/#philosophy" data-continuum-action="quiet" className="inline-flex min-h-11 items-center">How I work</Link>
        <Link href="/hiring" data-continuum-action="quiet" className="inline-flex min-h-11 items-center" aria-current={activePage==="hiring"?"page":undefined}>Hiring</Link>
        <a href="https://www.linkedin.com/in/josema-aguilar-dev" target="_blank" rel="noopener noreferrer" data-continuum-action="quiet" className="inline-flex min-h-11 items-center">LinkedIn ↗</a>
      </footer>
    </div>
  )
}
