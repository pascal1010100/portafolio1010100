import Link from "next/link"
import { ArrowUpRight } from "lucide-react"
import { SpatialSceneIsland } from "@/components/sections/hero/SpatialSceneIsland"
import { profile } from "@/data/profile"

export function HeroSection() {
  return (
    <section id="home" className="relative isolate overflow-hidden bg-[var(--observatory-graphite)] pt-24 sm:pt-28">
      <div className="hero-premium relative mx-auto min-h-[calc(100svh-7rem)] max-w-[1600px] overflow-hidden bg-[#030506] sm:min-h-[680px] lg:grid lg:grid-cols-[1.08fr_1fr] lg:items-center">
        <div className="absolute inset-0 bg-[url('/images/pascal-hero-environment-v2.png')] bg-cover bg-[62%_center] sm:bg-center" aria-hidden="true" />
        <div className="absolute inset-0 bg-[linear-gradient(90deg,#030506_0%,rgba(3,5,6,0.97)_36%,rgba(3,5,6,0.69)_58%,rgba(3,5,6,0.12)_82%,rgba(3,5,6,0)_100%)] max-lg:bg-[linear-gradient(180deg,rgba(3,5,6,0.92)_0%,rgba(3,5,6,0.84)_54%,rgba(3,5,6,0.22)_100%)]" aria-hidden="true" />
        <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(3,5,6,0.76)_0%,rgba(3,5,6,0.04)_28%,rgba(3,5,6,0.04)_72%,rgba(3,5,6,0.76)_100%)]" aria-hidden="true" />

        <div
          className="hero-copy relative z-20 flex min-w-0 flex-col px-6 pt-12 sm:px-12 sm:pt-16 lg:py-20 lg:pl-14 lg:pr-0 xl:pl-20"
        >
          <div className="hero-status mb-7 flex items-center gap-3 text-[10px] font-medium uppercase tracking-[0.22em] text-[#89cdff] sm:mb-6 sm:text-[11px]">
            <span className="h-px w-7 bg-[#89cdff]/70" aria-hidden="true" />
            Product engineering / digital systems
          </div>

          <h1 className="hero-title relative max-w-[620px] font-display text-[clamp(2.25rem,5.4vw,4.5rem)] font-medium leading-[1.04] tracking-[-0.055em] text-[#ecfeff] [text-wrap:balance]">
            {profile.headline}
          </h1>

          <p className="hero-subheadline mt-7 max-w-[46ch] text-base leading-[1.75] sm:text-lg text-[#a8bac2]">
            {profile.subheadline}
          </p>

          <div className="hero-actions mt-7 flex flex-col gap-3 min-[420px]:flex-row sm:mt-8">
            <Link href="#contact" className="liquid-sheen group inline-flex min-h-12 items-center justify-center gap-3 rounded-full border border-[#ecfeff] bg-[#ecfeff] px-5 py-3 text-sm font-semibold text-[#030506] shadow-[0_10px_24px_rgba(207,250,254,0.13)] transition hover:bg-white">
              <span>Discuss your project</span>
              <ArrowUpRight className="h-4 w-4 motion-safe:transition-transform motion-safe:group-hover:-translate-y-0.5 motion-safe:group-hover:translate-x-0.5" aria-hidden="true" />
            </Link>
            <Link href="#projects" className="group inline-flex min-h-12 items-center justify-center gap-3 rounded-full border border-[#203038] bg-[#101a20]/90 px-5 py-3 text-sm font-medium text-[#ecfeff] backdrop-blur-sm transition hover:border-[#89cdff]/45 hover:bg-[#132129]">
              <span>See selected work</span>
              <ArrowUpRight className="h-4 w-4 text-[#89cdff] motion-safe:transition-transform motion-safe:group-hover:-translate-y-0.5 motion-safe:group-hover:translate-x-0.5" aria-hidden="true" />
            </Link>
          </div>

          <div className="hero-proof mt-10 border-t border-white/10 pr-0 pt-5 text-[10px] font-medium uppercase tracking-[0.14em] text-[#a8bac2] sm:pr-0">
            <span className="sm:hidden">Independent practice&nbsp;&nbsp;·&nbsp;&nbsp;Guatemala / Remote</span>
            <span className="hidden sm:inline">Independent practice&nbsp;&nbsp;·&nbsp;&nbsp;Direct founder involvement&nbsp;&nbsp;·&nbsp;&nbsp;Guatemala / Remote</span>
          </div>
        </div>

        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_76%_48%,rgba(92,181,210,0.08),transparent_48%)]" aria-hidden="true" />
        <SpatialSceneIsland />
        <div className="pointer-events-none absolute inset-x-0 bottom-0 z-10 h-24 bg-gradient-to-t from-[#030506] to-transparent" aria-hidden="true" />
      </div>
    </section>
  )
}
