import Link from "next/link"
import { ArrowDown, ArrowUpRight } from "lucide-react"
import { SpatialSceneIsland } from "@/components/sections/hero/SpatialSceneIsland"

export function HeroSection() {
  return (
    <section id="home" className="relative isolate overflow-hidden bg-[#05090d] pt-16 lg:pt-20">
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_76%_35%,#234c60_0%,#10212b_28%,#05090d_70%)]" />
      <div className="relative mx-auto max-w-[1360px] px-5 sm:px-8">
        <div className="grid items-center lg:min-h-[calc(100svh-9rem)] lg:grid-cols-[0.92fr_1.08fr] lg:gap-0">
          <div className="relative -mx-5 order-first sm:mx-0 lg:order-last lg:col-start-2 lg:row-start-1 lg:-ml-20 lg:-mr-12">
            <SpatialSceneIsland />
          </div>
          <div className="relative z-20 pb-10 lg:col-start-1 lg:row-start-1 lg:py-16">
            <p className="mb-5 flex items-center gap-3 text-[10px] font-medium uppercase tracking-[0.19em] text-[#a5b5be]"><span className="h-px w-6 bg-[#42d9ff]" aria-hidden="true" /> Independent technology studio</p>
            <h1 className="font-display text-[clamp(2.6rem,7vw,5.4rem)] font-medium leading-[1.02] tracking-[-0.065em] text-[#edf5fa]">Engineering digital experiences.</h1>
            <p className="mt-5 max-w-[40ch] text-base leading-7 text-[#a5b5be] sm:text-lg">Design, technology and systems for ambitious businesses.</p>
            <Link href="#projects" className="mt-7 inline-flex min-h-12 items-center gap-5 rounded-full bg-[#edf5fa] px-6 text-sm font-medium text-[#080b0e] transition-colors hover:bg-cyan-100 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-cyan-100">Explore our work <ArrowUpRight className="h-4 w-4" aria-hidden="true" /></Link>
            <Link href="#services" className="mt-3 inline-flex min-h-12 items-center gap-2 px-4 text-sm text-white hover:text-cyan-100 focus-visible:outline focus-visible:outline-2 focus-visible:outline-cyan-100">Our expertise <ArrowUpRight className="h-4 w-4" aria-hidden="true" /></Link>
          </div>
        </div>
        <div className="flex items-center justify-between gap-3 border-t border-white/10 py-5 text-[10px] uppercase tracking-[0.12em] text-[#a5b5be]">
          <span>01 / Identity</span>
          <Link href="#projects" className="inline-flex min-h-11 items-center gap-2">Scroll to explore <ArrowDown className="h-3 w-3" aria-hidden="true" /></Link>
        </div>
      </div>
    </section>
  )
}
