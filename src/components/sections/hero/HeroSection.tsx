import Link from "next/link"
import { ArrowDown, ArrowUpRight } from "lucide-react"
import { SpatialSceneIsland } from "@/components/sections/hero/SpatialSceneIsland"

export function HeroSection() {
  return (
    <section id="home" className="relative isolate overflow-hidden bg-[#101514] pt-16 lg:pt-20">
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 [background:radial-gradient(ellipse_at_68%_40%,#263b34_0%,#17231f_30%,#101514_68%)]" />
      <div aria-hidden="true" className="pointer-events-none absolute inset-x-0 bottom-0 h-36 bg-gradient-to-t from-[#030506] to-transparent" />
      <div className="relative mx-auto max-w-[1440px] px-6 sm:px-10 lg:px-16">
        <div className="relative grid min-h-[calc(100svh-9rem)] content-center lg:min-h-[calc(100svh-10rem)] lg:grid-cols-12 lg:items-center">
          <p className="relative z-20 mt-8 flex items-center gap-3 text-[10px] uppercase tracking-[0.21em] text-[#b8c8bf] lg:absolute lg:top-8 lg:mt-0"><span className="h-px w-7 bg-[#a1d5c9]" aria-hidden="true" /> Independent design &amp; engineering studio</p>
          <div className="relative -mx-3 -my-2 sm:mx-0 lg:absolute lg:inset-y-0 lg:left-[30%] lg:right-0 lg:flex lg:items-center [&>.hero-scene]:w-full">
            <SpatialSceneIsland />
          </div>
          <div className="relative z-20 pb-10 lg:col-span-8 lg:py-24 lg:pointer-events-none [&_a]:pointer-events-auto">
            <h1 className="font-display text-[clamp(2.9rem,6.2vw,6rem)] font-light leading-[0.98] tracking-[-0.055em] text-[#eae7de]">
              Intelligence<br/><span className="font-serif font-normal italic tracking-[-0.045em] text-[#d1e0d6]">in motion.</span>
            </h1>
            <p className="mt-6 max-w-[36ch] text-base leading-relaxed text-[#b4c2b9] sm:text-lg">Design, engineering and digital experiences shaped with purpose.</p>
            <div className="mt-7 flex flex-wrap items-center gap-x-8 gap-y-2">
              <Link href="#projects" className="group inline-flex min-h-12 items-center gap-8 border-b border-[#9dbdb0]/60 text-sm text-[#eae7de] transition-colors hover:border-[#a1d5c9] hover:text-[#a1d5c9] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#a1d5c9]">Explore our work <ArrowUpRight className="h-4 w-4 transition-transform motion-safe:group-hover:-translate-y-0.5 motion-safe:group-hover:translate-x-0.5" aria-hidden="true" /></Link>
              <Link href="#services" className="inline-flex min-h-12 items-center gap-2 text-sm text-[#b4c2b9] hover:text-[#eae7de] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#a1d5c9]">Our expertise <ArrowUpRight className="h-3 w-3" aria-hidden="true" /></Link>
            </div>
          </div>
        </div>
        <div className="flex items-center justify-between gap-3 border-t border-[#b4c2b9]/20 py-2 text-[10px] uppercase tracking-[0.16em] text-[#b4c2b9]">
          <span>01 / Selected work</span>
          <Link href="#projects" className="inline-flex min-h-11 items-center gap-2 focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#a1d5c9]">Scroll to explore <ArrowDown className="h-3 w-3" aria-hidden="true" /></Link>
        </div>
      </div>
    </section>
  )
}
