import Link from "next/link"
import { ArrowDown, ArrowUpRight } from "lucide-react"
import { SpatialSceneIsland } from "@/components/sections/hero/SpatialSceneIsland"

export function HeroSection() {
  return (
    <section id="home" className="relative isolate overflow-hidden bg-[#03070a] pt-20 text-[#eaf4f8] lg:pt-24">
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 [background:radial-gradient(ellipse_at_50%_55%,#153a4a_0%,#081b24_35%,#03070a_75%)]" />
      <div className="relative mx-auto max-w-[1440px] px-6 sm:px-10 lg:px-16">
        <div className="flex items-center justify-between gap-4 border-t border-white/15 pt-5 text-[10px] uppercase tracking-[0.16em] text-[#a5b5be]">
          <span className="flex items-center gap-3"><span aria-hidden="true" className="h-1.5 w-1.5 rounded-full bg-[#83c5d5]" /> Independent digital studio</span>
          <span className="hidden sm:block">Design / Engineering</span>
        </div>
        <div className="relative z-20 pt-8 sm:pt-10 lg:pt-12">
          <h1 className="max-w-[24ch] font-display text-[clamp(2.5rem,5.6vw,5.6rem)] font-normal leading-[1.02] tracking-[-0.055em]">
            Engineering digital<br className="hidden sm:block" /> <span className="text-[#b5dbe6]">experiences.</span>
          </h1>
        </div>
        <div className="relative -mx-3 sm:mx-0 lg:-mt-10 [&>.hero-scene]:w-full [&>.hero-scene]:lg:h-[clamp(18rem,42svh,29rem)]">
          <SpatialSceneIsland />
          <div aria-hidden="true" className="pointer-events-none absolute left-0 top-1/2 hidden w-16 border-t border-[#83c5d5]/30 lg:block" />
          <div aria-hidden="true" className="pointer-events-none absolute right-0 top-1/2 hidden w-16 border-t border-[#83c5d5]/30 lg:block" />
        </div>
        <div className="relative z-20 grid gap-5 border-t border-white/15 py-6 md:grid-cols-[1fr_auto] md:items-center lg:py-7">
          <p className="max-w-[48ch] text-sm leading-relaxed text-[#a5b5be] sm:text-base">We design and build websites, digital products and systems for ambitious businesses.</p>
          <div className="flex flex-wrap items-center gap-x-6 gap-y-2">
            <Link href="#projects" className="group inline-flex min-h-12 items-center gap-8 border border-[#83c5d5]/50 bg-[#83c5d5]/[0.06] px-5 text-sm transition-colors hover:bg-[#83c5d5]/15 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#83c5d5]">Selected work <ArrowUpRight className="h-4 w-4 motion-safe:transition-transform motion-safe:group-hover:-translate-y-0.5 motion-safe:group-hover:translate-x-0.5" aria-hidden="true" /></Link>
            <Link href="#services" className="inline-flex min-h-12 items-center gap-2 text-sm text-[#b5dbe6] hover:text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#83c5d5]">Expertise <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" /></Link>
          </div>
        </div>
        <div className="flex items-center justify-between border-t border-white/10 py-2 text-[10px] uppercase tracking-[0.14em] text-[#a5b5be]">
          <span>Pascal.dev / 01</span>
          <Link href="#projects" className="inline-flex min-h-11 items-center gap-2 focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#83c5d5]">Explore <ArrowDown className="h-3 w-3" aria-hidden="true" /></Link>
        </div>
      </div>
    </section>
  )
}
