import Link from "next/link"
import { ArrowUpRight } from "lucide-react"
import { SpatialSceneIsland } from "@/components/sections/hero/SpatialSceneIsland"

export function HeroSection() {
  return (
    <section id="home" className="relative isolate overflow-hidden bg-[#030506] pt-20 lg:pt-24">
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_70%_48%,rgba(66,217,255,0.09),transparent_55%)]" aria-hidden="true" />
      <div className="relative mx-auto grid max-w-[1360px] items-center px-5 pb-12 pt-10 sm:px-8 lg:min-h-[calc(100svh-6rem)] lg:grid-cols-[1fr_1fr] lg:gap-8 lg:py-16">
        <div className="relative z-20 min-w-0">
          <p className="hero-status mb-5 flex items-center gap-3 text-[10px] font-medium uppercase tracking-[0.2em] text-cyan-100/80"><span className="h-px w-6 bg-cyan-100/70" aria-hidden="true" /> Independent technology studio</p>
          <h1 className="hero-title text-[clamp(2.6rem,8vw,5.4rem)] font-medium leading-[1.02] tracking-[-0.055em] text-[#ecfeff]">
            Digital products.<br />
            <span className="text-[#a8bac2]">Built with intent.</span>
          </h1>
          <p className="hero-subheadline mt-5 max-w-[40ch] text-base leading-7 text-[#b4c2c9] sm:text-lg">We design and engineer websites, digital products and systems for real businesses.</p>
          <div className="hero-actions mt-7 hidden flex-wrap items-center gap-5 lg:flex">
            <Link href="#contact" className="inline-flex min-h-12 items-center gap-4 rounded-full bg-[#ecfeff] px-6 text-sm font-medium text-[#030506] transition-colors hover:bg-cyan-100">Discuss your project <ArrowUpRight className="h-4 w-4" aria-hidden="true" /></Link>
            <Link href="#projects" className="inline-flex min-h-12 items-center gap-2 text-sm text-white/80 hover:text-white">See selected work <ArrowUpRight className="h-4 w-4" aria-hidden="true" /></Link>
          </div>
        </div>
        <div className="relative -mx-5 sm:-mx-8 lg:mx-0">
          <SpatialSceneIsland />
        </div>
        <div className="relative z-20 flex flex-wrap items-center gap-x-5 gap-y-2 lg:hidden">
          <Link href="#contact" className="inline-flex min-h-12 items-center gap-3 rounded-full bg-[#ecfeff] px-5 text-sm font-medium text-[#030506]">Discuss your project <ArrowUpRight className="h-4 w-4" aria-hidden="true" /></Link>
          <Link href="#projects" className="inline-flex min-h-11 items-center gap-2 text-sm text-white/80">See selected work <ArrowUpRight className="h-4 w-4" aria-hidden="true" /></Link>
        </div>
      </div>
    </section>
  )
}
