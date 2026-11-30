import Link from "next/link"
import { ArrowUpRight } from "lucide-react"
import { SectionContainer } from "@/components/ui/section-container"
import { SectionHeader } from "@/components/ui/SectionHeader"

const services = [
  {
    number: "01",
    title: "Websites & Experiences",
    description: "A focused commercial website for a business that needs to explain its offer and guide visitors toward bookings, inquiries, or sales.",
    scope: "Positioning · Responsive design · Development · Technical SEO",
    fit: "For a clearer commercial launch",
    evidence: [
      {
        title: "Mandalas Hostal",
        href: "/projects/mandalas-hostal",
        proof: "Direct Cloudbeds booking journeys",
      },
      {
        title: "GuateRaw Travel",
        href: "/projects/guateraw-travel",
        proof: "Live landing page with verified booking options",
      },
    ],
  },
  {
    number: "02",
    title: "Digital Operations",
    description: "A scoped web tool for a process that currently depends on messages, spreadsheets, or manual coordination.",
    scope: "Process mapping · Data capture · Focused dashboard · Integrations",
    fit: "For a structured operational workflow",
    evidence: [
      {
        title: "Not Your Money Laundry",
        href: "/projects/not-your-money-laundry",
        proof: "Guided request-to-WhatsApp workflow",
      },
      {
        title: "Mandalas Hostal",
        href: "/projects/mandalas-hostal",
        proof: "Read-only Cloudbeds operations integration",
      },
    ],
  },
  {
    number: "03",
    title: "Digital Products",
    description: "A first operational version of a web product built to test a focused proposition without overbuilding the platform.",
    scope: "MVP definition · Full-stack development · Critical integrations · Launch",
    fit: "For a focused first release",
    evidence: [
      {
        title: "Nativa Market",
        href: "/projects/nativa-market",
        proof: "Public ecommerce demo with catalogue, cart, and checkout",
      },
      {
        title: "Open Narrative",
        href: "/projects/open-narrative",
        proof: "Public SaaS editor with analysis and access flows",
      },
    ],
  },
]

export function ServicesSection() {
  return (
    <SectionContainer id="services" className="relative py-20 sm:py-28 lg:py-36">
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_85%_40%,rgba(137,205,255,0.065),transparent_55%)]" aria-hidden="true" />
      <div className="relative grid gap-12 lg:grid-cols-[0.85fr_1.15fr] lg:gap-20">
        <div className="lg:sticky lg:top-32 lg:self-start">
          <SectionHeader subtitle="Expertise" title="Beyond the interface." description="Design and engineering for businesses that need more than a website." />
          <Link href="#contact" className="group inline-flex min-h-12 items-center gap-3 rounded-full border border-white/20 px-6 text-sm text-white transition-colors hover:bg-cyan-50 hover:text-black">
            Discuss your project <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>
        <div className="border-t border-white/15">
          {services.map((service) => (
            <article key={service.title} className="group relative border-b border-white/15 py-9 sm:py-12">
              <div className="pointer-events-none absolute inset-0 bg-gradient-to-r from-cyan-100/[0.035] to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100 group-focus-within:opacity-100" aria-hidden="true" />
              <div className="relative">
                <div className="flex items-baseline gap-4">
                  <span className="text-xs tabular-nums text-cyan-100/65">{service.number}</span>
                  <h3 className="font-display text-3xl font-medium tracking-[-0.045em] text-white sm:text-4xl">{service.title}</h3>
                </div>
                <p className="mt-5 max-w-[55ch] text-base leading-7 text-white/75">{service.description}</p>
                <p className="mt-4 text-sm leading-6 text-white/60">{service.scope}</p>
                <details className="mt-5">
                  <summary className="min-h-11 cursor-pointer py-3 text-sm font-medium text-cyan-100/85">Explore relevant work</summary>
                  <ul aria-label={`${service.title} relevant case studies`} className="space-y-2 pb-2">
                    {service.evidence.map((item) => (
                      <li key={item.href}>
                        <Link href={item.href} aria-label={`${item.title}: ${item.proof}`} className="inline-flex min-h-11 items-center gap-3 text-sm text-white/75 transition-colors hover:text-white">
                          <span>{item.title} <span className="text-white/60">— {item.proof}</span></span>
                          <ArrowUpRight className="h-4 w-4 shrink-0" aria-hidden="true" />
                        </Link>
                      </li>
                    ))}
                  </ul>
                </details>
              </div>
            </article>
          ))}
          <p className="mt-6 text-sm leading-6 text-white/60">Every engagement begins with a conversation about your goals, scope and investment.</p>
        </div>
      </div>
    </SectionContainer>
  )
}
