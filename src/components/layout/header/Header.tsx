"use client"

import { useEffect, useRef, useState } from "react"
import Link from "next/link"
import { AnimatePresence, motion, useReducedMotion } from "framer-motion"
import { ArrowUpRight, X } from "lucide-react"
import { PascalMark } from "@/components/brand/PascalMark"
import { cn } from "@/lib/utils"

const navItems = [
  { id: "projects", name: "Work", homeHref: "#projects", siteHref: "/projects" },
  { id: "services", name: "Expertise", homeHref: "#services", siteHref: "/#services" },
  { id: "about", name: "Studio", homeHref: "#about", siteHref: "/#about" },
] as const

type NavbarProps = {
  context?: "home" | "work" | "hiring"
}

export function Navbar({ context = "home" }: NavbarProps) {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)
  const [activeSection, setActiveSection] = useState(context === "work" ? "projects" : "home")
  const [scrolled, setScrolled] = useState(context !== "home")
  const shouldReduceMotion = useReducedMotion() ?? false
  const menuButtonRef = useRef<HTMLButtonElement>(null)

  useEffect(() => {
    if (context !== "home") return

    const handleScroll = () => {
      setScrolled(window.scrollY > 16)
      const observedSections = ["home", ...navItems.map((item) => item.id), "contact"]
      const scrollPosition = window.scrollY + 160
      const visible = observedSections.findLast((id) => {
        const element = document.getElementById(id)
        return element ? element.offsetTop <= scrollPosition : false
      })
      setActiveSection(visible || "home")
    }

    window.addEventListener("scroll", handleScroll, { passive: true })
    handleScroll()
    return () => window.removeEventListener("scroll", handleScroll)
  }, [context])

  useEffect(() => {
    if (!isMobileMenuOpen) return

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key !== "Escape") return
      setIsMobileMenuOpen(false)
      requestAnimationFrame(() => menuButtonRef.current?.focus())
    }

    document.addEventListener("keydown", handleKeyDown)
    return () => document.removeEventListener("keydown", handleKeyDown)
  }, [isMobileMenuOpen])

  const handleHomeAnchor = (href: string) => {
    if (context !== "home") return
    const shouldRestoreMenuFocus = isMobileMenuOpen
    document.querySelector(href)?.scrollIntoView({ behavior: shouldReduceMotion ? "auto" : "smooth" })
    setIsMobileMenuOpen(false)
    if (shouldRestoreMenuFocus) requestAnimationFrame(() => menuButtonRef.current?.focus())
  }

  const closeMobileMenu = () => setIsMobileMenuOpen(false)
  const cta = context === "hiring"
    ? { href: "mailto:josemanu0885@gmail.com?subject=Opportunity%20via%20Pascal.dev", short: "Résumé", long: "Request résumé" }
    : { href: context === "home" ? "#contact" : "/#contact", short: "Contact", long: "Let’s talk" }

  return (
    <header className={cn(
      "fixed inset-x-0 top-0 z-50 transition duration-300",
      scrolled || isMobileMenuOpen ? "border-b border-white/10 bg-[#080b0e]/95 backdrop-blur-xl" : "bg-gradient-to-b from-[#05090d]/90 to-transparent",
    )}>
      <div className={cn(
        "mx-auto flex h-16 max-w-[1440px] items-center justify-between px-5 sm:px-8 lg:h-20 lg:px-12",
      )}>
        <Link
          href={context === "home" ? "#home" : "/"}
          onClick={context === "home" ? () => handleHomeAnchor("#home") : undefined}
          className="inline-flex items-center gap-2 font-display text-xl font-medium tracking-[-0.035em] text-[#ecfeff]"
          aria-label="Pascal.dev home"
        >
          <PascalMark compact className="border-0 bg-transparent" />
          <span>Pascal<span className="text-white/55">.dev</span></span>
        </Link>

        <nav className="hidden items-center gap-4 lg:flex" aria-label="Primary navigation">
          {navItems.map((item) => {
            const href = context === "home" ? item.homeHref : item.siteHref
            const isActive = context === "home" ? activeSection === item.id : context === "work" && item.id === "projects"
            return (
              <Link
                key={item.id}
                href={href}
                onClick={context === "home" ? () => handleHomeAnchor(item.homeHref) : undefined}
                aria-current={isActive ? (context === "home" ? "location" : "page") : undefined}
                className={cn(
                  "relative inline-flex min-h-11 items-center px-2 py-2 text-sm font-normal xl:px-4 transition after:absolute after:inset-x-4 after:bottom-0 after:h-0.5 after:rounded-full after:bg-[#89cdff] after:transition-transform",
                  isActive ? "text-white after:scale-x-100" : "text-white/55 after:scale-x-0 hover:text-white",
                )}
              >
                {item.name}
              </Link>
            )
          })}
          <a
            href={cta.href}
            aria-current={context === "home" && activeSection === "contact" ? "location" : undefined}
            onClick={context === "home" ? () => handleHomeAnchor("#contact") : undefined}
            className="ml-5 inline-flex min-h-11 items-center gap-3 border-b border-white/35 px-1 py-2.5 text-sm font-medium text-[#ecfeff] transition hover:border-cyan-100 hover:text-cyan-100"
          >
            {cta.long}<ArrowUpRight className="h-4 w-4" aria-hidden="true" />
          </a>
        </nav>

        <div className="flex items-center gap-2 lg:hidden">
          <a
            href={cta.href}
            aria-current={context === "home" && activeSection === "contact" ? "location" : undefined}
            onClick={context === "home" ? () => handleHomeAnchor("#contact") : undefined}
            className="hidden min-h-11 items-center rounded-xl border border-[#203038] bg-[#101a20] px-4 py-2 text-sm font-medium text-[#ecfeff] sm:inline-flex"
          >
            {cta.short}
          </a>
          <button
            ref={menuButtonRef}
            type="button"
            className="inline-flex min-h-11 items-center gap-3 px-2 text-xs font-medium uppercase tracking-[0.14em] text-white"
            onClick={() => setIsMobileMenuOpen((open) => !open)}
            aria-label={isMobileMenuOpen ? "Close menu" : "Open menu"}
            aria-expanded={isMobileMenuOpen}
            aria-controls="mobile-navigation"
          >
            {isMobileMenuOpen ? "Close" : "Menu"}
            {isMobileMenuOpen ? <X className="h-5 w-5" /> : <span className="flex w-6 flex-col items-end gap-1.5" aria-hidden="true"><span className="h-px w-6 bg-white" /><span className="h-px w-4 bg-cyan-100" /></span>}
          </button>
        </div>
      </div>

      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.nav
            id="mobile-navigation"
            initial={shouldReduceMotion ? false : { opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={shouldReduceMotion ? { opacity: 1, y: 0 } : { opacity: 0, y: -8 }}
            transition={{ duration: shouldReduceMotion ? 0 : 0.24, ease: [0.16, 1, 0.3, 1] }}
            className="h-[calc(100dvh-4rem)] overflow-y-auto border-t border-white/10 bg-[#080b0e] px-6 pb-8 pt-5 lg:hidden"
            aria-label="Mobile navigation"
          >
            <div className="mx-auto flex max-w-7xl flex-col gap-1">
              {navItems.map((item, index) => {
                const href = context === "home" ? item.homeHref : item.siteHref
                const isActive = context === "home" ? activeSection === item.id : context === "work" && item.id === "projects"
                return (
                  <Link
                    key={item.id}
                    href={href}
                    onClick={context === "home" ? () => handleHomeAnchor(item.homeHref) : closeMobileMenu}
                    aria-current={isActive ? (context === "home" ? "location" : "page") : undefined}
                    className={cn(
                      "flex min-h-16 items-center gap-4 border-b border-white/10 py-5 font-display text-3xl font-medium tracking-tight transition-colors hover:text-white",
                      isActive ? "text-white" : "text-white/75",
                    )}
                  >
                    <span className="font-sans text-xs tracking-widest text-[#a5b5be]">0{index + 1}</span>
                    {item.name}<ArrowUpRight className="ml-auto h-5 w-5 text-[#a5b5be]" aria-hidden="true" />
                  </Link>
                )
              })}
              <a href={cta.href} aria-current={context === "home" && activeSection === "contact" ? "location" : undefined} onClick={context === "home" ? () => handleHomeAnchor("#contact") : closeMobileMenu} className="flex min-h-16 items-center gap-4 border-b border-white/10 py-5 font-display text-3xl text-white">
                <span className="font-sans text-xs tracking-widest text-[#a5b5be]">04</span>{context === "hiring" ? cta.long : "Contact"}<ArrowUpRight className="ml-auto h-5 w-5 text-[#a5b5be]" aria-hidden="true" />
              </a>
              <div className="mt-12 space-y-3"><p className="text-xs uppercase tracking-widest text-[#a5b5be]">Independent technology studio</p><p className="text-lg text-white">Let’s build something meaningful.</p></div>
            </div>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  )
}
