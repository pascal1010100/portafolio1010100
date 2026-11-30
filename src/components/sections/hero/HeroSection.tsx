import Link from "next/link"
import { ArrowDown, ArrowUpRight } from "lucide-react"
import { SpatialSceneIsland } from "@/components/sections/hero/SpatialSceneIsland"

export function HeroSection() {
  return (
    <section id="home" className="relative isolate overflow-hidden bg-[#05090d] pt-16 lg:pt-20">
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_72%_34%,#19262d_0%,#0b1116_35%,#05090d_72%)]" />
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 opacity-60 [background:radial-gradient(ellipse_at_75%_72%,rgba(80,169,190,.15),transparent_27%),radial-gradient(ellipse_at_50%_10%,rgba(170,190,200,.06),transparent_50%)]" />
      <div aria-hidden="true" className="pointer-events-none absolute inset-x-0 bottom-0 h-40 bg-gradient-to-t from-[#030506] to-transparent" />
      <div className="relative mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
        <div className="relative grid items-center lg:min-h-[calc(100svh-9rem)] lg:grid-cols-12">
          <div className="relative -mx-5 order-first sm:mx-0 lg:absolute lg:inset-y-0 lg:left-[35%] lg:right-[-7%] lg:flex lg:items-center [&>.hero-scene]:w-full">
            <div aria-hidden="true" className="pointer-events-none absolute inset-x-[12%] bottom-[12%] h-[18%] rounded-[100%] bg-[#447c88]/20 blur-3xl" />
            <SpatialSceneIsland />
          </div>
          <div className="relative z-20 -mt-5 pb-6 lg:mt-0 lg:col-span-7 lg:py-12 lg:pointer-events-none [&_a]:pointer-events-auto">
            <p className="mb-3 flex items-center gap-3 text-[10px] font-medium uppercase tracking-[0.19em] text-[#a5b5be]"><span className="h-px w-6 bg-[#42d9ff]" aria-hidden="true" /> Independent technology studio</p>
            <h1 className="max-w-[13ch] font-display text-[clamp(2.6rem,6.3vw,6.2rem)] font-medium leading-[0.98] tracking-[-0.065em] text-[#edf5fa] [text-wrap:balance]">Engineering<br className="hidden lg:block" /> digital <span className="text-[#d1e3e9]">experiences.</span></h1>
            <p className="mt-5 max-w-[40ch] text-base leading-7 text-[#a5b5be] sm:text-lg">Design, technology and systems for ambitious businesses.</p>
            <div className="mt-6 flex flex-col items-stretch gap-3 sm:flex-row sm:flex-wrap sm:items-center">
            <Link href="#projects" className="inline-flex min-h-12 items-center justify-between gap-5 rounded-full bg-[#edf5fa] px-6 text-sm font-medium text-[#080b0e] transition-colors hover:bg-cyan-100 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-cyan-100">Explore our work <ArrowUpRight className="h-4 w-4" aria-hidden="true" /></Link>
            <Link href="#services" className="inline-flex min-h-12 items-center justify-center gap-2 px-4 text-sm text-white hover:text-cyan-100 focus-visible:outline focus-visible:outline-2 focus-visible:outline-cyan-100">Our expertise <ArrowUpRight className="h-4 w-4" aria-hidden="true" /></Link>
            </div>
          </div>
        </div>
        <div className="flex items-center justify-between gap-3 border-t border-white/10 py-2 text-[10px] uppercase tracking-[0.12em] text-[#a5b5be]">
          <span>01 / Identity</span>
          <Link href="#projects" className="inline-flex min-h-11 items-center gap-2">Scroll to explore <ArrowDown className="h-3 w-3" aria-hidden="true" /></Link>
        </div>
      </div>
    </section>
  )
}
