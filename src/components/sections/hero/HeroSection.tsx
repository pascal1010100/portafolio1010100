import Link from "next/link"
import { ArrowDown, ArrowUpRight } from "lucide-react"
import { SpatialSceneIsland } from "@/components/sections/hero/SpatialSceneIsland"

export function HeroSection() {
  return (
    <section id="home" className="relative isolate overflow-hidden bg-[#03070a] pt-16 lg:pt-20">
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 [background:radial-gradient(ellipse_at_68%_40%,#194354_0%,#071e27_35%,#03070a_68%)]" />
      <div aria-hidden="true" className="pointer-events-none absolute inset-x-0 bottom-0 h-36 bg-gradient-to-t from-[#030506] to-transparent" />
      <div className="relative mx-auto max-w-[1440px] px-6 sm:px-10 lg:px-16">
        <div className="relative grid min-h-[calc(100svh-9rem)] content-center lg:min-h-[calc(100svh-10rem)] lg:grid-cols-12 lg:items-center">
          <p className="relative z-20 mt-8 flex items-center gap-3 text-[10px] uppercase tracking-[0.21em] text-[#a5b5be] lg:absolute lg:top-8 lg:mt-0"><span className="h-px w-7 bg-[#83c5d5]" aria-hidden="true" /> Independent design &amp; engineering studio</p>
          <div className="relative -mx-3 -my-2 sm:mx-0 lg:absolute lg:inset-y-0 lg:left-[30%] lg:right-0 lg:flex lg:items-center [&>.hero-scene]:w-full">
            <SpatialSceneIsland />
          </div>
          <div className="relative z-20 pb-10 lg:col-span-8 lg:py-24 lg:pointer-events-none [&_a]:pointer-events-auto">
            <h1 className="font-display text-[clamp(2.9rem,6.2vw,6rem)] font-light leading-[0.98] tracking-[-0.055em] text-[#eaf4f8]">
              Intelligence<br/><span className="font-display font-light tracking-[-0.055em] text-[#b5dbe6]">in motion.</span>
            </h1>
            <p className="mt-6 max-w-[36ch] text-base leading-relaxed text-[#a5b5be] sm:text-lg">Design, engineering and digital experiences shaped with purpose.</p>
            <div className="mt-7 flex flex-wrap items-center gap-x-8 gap-y-2">
              <Link href="#projects" className="group inline-flex min-h-12 items-center gap-8 border-b border-[#83c5d5]/60 text-sm text-[#eaf4f8] transition-colors hover:border-[#83c5d5] hover:text-[#83c5d5] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#83c5d5]">Explore our work <ArrowUpRight className="h-4 w-4 transition-transform motion-safe:group-hover:-translate-y-0.5 motion-safe:group-hover:translate-x-0.5" aria-hidden="true" /></Link>
              <Link href="#services" className="inline-flex min-h-12 items-center gap-2 text-sm text-[#a5b5be] hover:text-[#eaf4f8] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#83c5d5]">Our expertise <ArrowUpRight className="h-3 w-3" aria-hidden="true" /></Link>
            </div>
          </div>
        </div>
        <div className="flex items-center justify-between gap-3 border-t border-[#a5b5be]/20 py-2 text-[10px] uppercase tracking-[0.16em] text-[#a5b5be]">
          <span>01 / Selected work</span>
          <Link href="#projects" className="inline-flex min-h-11 items-center gap-2 focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#83c5d5]">Scroll to explore <ArrowDown className="h-3 w-3" aria-hidden="true" /></Link>
        </div>
      </div>
    </section>
  )
}
