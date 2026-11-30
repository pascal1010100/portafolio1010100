import Image from "next/image"
import mandalasImage from "../../../../public/images/mandalas.png"
import nativaImage from "../../../../public/images/nativa-market.png"
import narrativeImage from "../../../../public/images/opennarrative.png"
import Link from "next/link"
import { ArrowUpRight } from "lucide-react"
import { SectionContainer } from "@/components/ui/section-container"
import { SectionHeader } from "@/components/ui/SectionHeader"
import { projects } from "@/data/projects"

const projectImages = { "mandalas-hostal": mandalasImage, "nativa-market": nativaImage, "open-narrative": narrativeImage } as const

const featuredOrder = ["mandalas-hostal", "nativa-market", "open-narrative"]

export function ProjectsSection() {
  const selectedProjects = featuredOrder.flatMap((slug) =>
    projects.filter((project) => project.slug === slug && project.featured)
  )

  return (
    <SectionContainer id="projects" className="py-20 sm:py-28 lg:py-36">
      <SectionHeader
        subtitle="Selected work"
        title="Digital products. Real businesses."
        description="A selection of websites and applications, from the first idea to the delivered experience."
      />

      <div className="grid gap-y-14 lg:grid-cols-12 lg:gap-x-10 lg:gap-y-24">
        {selectedProjects.map((project, index) => (
          <ProjectCard key={project.slug} project={project} index={index} />
        ))}
      </div>

      <div className="mt-12 flex justify-center sm:mt-16">
        <Link href="/projects" className="group inline-flex min-h-11 items-center gap-3 rounded-full border border-white/20 px-6 py-3 text-sm font-medium text-white transition-colors hover:border-cyan-100 hover:bg-cyan-50 hover:text-black focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-cyan-100">
          View all projects
          <ArrowUpRight className="h-4 w-4 motion-safe:transition-transform motion-safe:group-hover:-translate-y-0.5 motion-safe:group-hover:translate-x-0.5" aria-hidden="true" />
        </Link>
      </div>
    </SectionContainer>
  )
}

function ProjectCard({ project, index }: { project: (typeof projects)[number]; index: number }) {
  const image = projectImages[project.slug as keyof typeof projectImages]
  if (!image) return null
  return (
    <article className={index === 0 ? "lg:col-span-12" : index === 1 ? "lg:col-span-7" : "lg:col-span-5 lg:mt-24"}>
      <Link href={`/projects/${project.slug}`} aria-label={`Read ${project.title} case study`} className="group block rounded-lg focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-8 focus-visible:outline-cyan-100">
        <div className="relative isolate rounded-lg bg-[#101a20] shadow-[0_24px_70px_-35px_rgba(0,0,0,0.85)]">
          <Image
            src={image}
            alt={project.imageAlt}
            sizes={index === 0 ? "(min-width: 1280px) 1280px, 100vw" : index === 1 ? "(min-width: 1024px) 58vw, 100vw" : "(min-width: 1024px) 42vw, 100vw"}
            className="block h-auto w-full rounded-lg"
          />
          <div className="pointer-events-none absolute inset-0 rounded-lg ring-1 ring-inset ring-white/10" aria-hidden="true" />
        </div>
        <div className="flex items-start justify-between gap-4 py-5 sm:py-7">
          <div className="min-w-0">
            <p className="text-xs uppercase tracking-[0.14em] text-cyan-100/75">{project.category}</p>
            <h3 className="mt-2 text-3xl font-medium tracking-[-0.045em] text-white sm:text-4xl">{project.title}</h3>
            <p className="mt-2 max-w-2xl text-sm leading-6 text-white/70">{project.description}</p>
            <p className="mt-3 text-xs leading-5 text-white/65">{project.status}</p>
          </div>
          <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-white/20 text-white transition-colors group-hover:border-cyan-100 group-hover:bg-cyan-50 group-hover:text-black">
            <ArrowUpRight className="h-5 w-5" aria-hidden="true" />
          </span>
        </div>
      </Link>
    </article>
  )
}
