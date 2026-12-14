
import { notFound } from "next/navigation"
import Link from "next/link"
import Image from "next/image"
import { ArrowLeft, ArrowUpRight, Github, ExternalLink, Layers, CheckCircle2, ShieldCheck, LockKeyhole } from "lucide-react"
import { ProjectShell } from "@/components/layout/ProjectShell"
import { PRIVATE_PROJECT_EVIDENCE_SOURCE, projects, type ProjectEvidence } from "@/data/projects"
import { absoluteUrl } from "@/lib/site"

type ProjectPageProps = {
    params: Promise<{ slug: string }>
}

function formatVerifiedDate(value: string) {
    return new Intl.DateTimeFormat("en-US", {
        day: "numeric",
        month: "short",
        year: "numeric",
        timeZone: "UTC",
    }).format(new Date(`${value}T00:00:00Z`))
}

function EvidenceItem({ item }: { item: ProjectEvidence }) {
    const isPublic = item.source !== PRIVATE_PROJECT_EVIDENCE_SOURCE
    const content = (
        <>
            {isPublic ? (
                <ExternalLink className="mt-0.5 h-4 w-4 shrink-0 text-cyan-100/75" aria-hidden="true" />
            ) : (
                <LockKeyhole className="mt-0.5 h-4 w-4 shrink-0 text-zinc-500" aria-hidden="true" />
            )}
            <span className="min-w-0">
                <span className="block font-medium">{item.label}</span>
                <span className={`mt-1 inline-flex rounded-full border px-2 py-0.5 text-[0.65rem] font-mono uppercase tracking-wide ${isPublic ? "border-cyan-100/15 bg-cyan-100/[0.06] text-cyan-100/70" : "border-white/10 bg-white/[0.025] text-zinc-500"}`}>
                    {item.source}
                </span>
                <span className="mt-2 block text-xs leading-5 text-zinc-400">
                    Supports: {item.supports}
                </span>
            </span>
        </>
    )

    return item.url ? (
        <a href={item.url} target="_blank" rel="noopener noreferrer" className="flex min-h-11 items-start gap-3 rounded-lg py-1.5 text-sm text-zinc-300 transition hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary">
            {content}
        </a>
    ) : (
        <div className="flex items-start gap-3 rounded-lg border border-dashed border-white/10 bg-black/10 p-3 text-sm text-zinc-300">{content}</div>
    )
}

function serializeJsonLd(value: unknown) {
    return JSON.stringify(value).replace(/</g, "\\u003c")
}

export function generateStaticParams() {
    return projects.map((project) => ({
        slug: project.slug,
    }))
}

export async function generateMetadata({ params }: ProjectPageProps) {
    const { slug } = await params
    const project = projects.find((p) => p.slug === slug)

    if (!project) {
        return {
            title: "Project not found",
        }
    }

    const pageUrl = absoluteUrl(`/projects/${project.slug}`)
    const absoluteImage = absoluteUrl(project.image)

    return {
        title: `${project.title} | Pascal.dev`,
        description: project.description,
        alternates: {
            canonical: pageUrl,
        },
        openGraph: {
            title: project.title,
            description: project.description,
            type: "article",
            url: pageUrl,
            images: [
                {
                    url: absoluteImage,
                    width: 1200,
                    height: 630,
                    alt: project.imageAlt,
                },
            ],
        },
        twitter: {
            card: "summary_large_image",
            title: project.title,
            description: project.description,
            images: [absoluteImage],
        },
    }
}


export default async function ProjectPage({ params }: ProjectPageProps) {
    const { slug } = await params
    const project = projects.find((p) => p.slug === slug)
    const currentIndex = projects.findIndex((p) => p.slug === slug)
    const nextProject = projects[(currentIndex + 1) % projects.length]

    if (!project) {
        notFound()
    }

    const pageUrl = absoluteUrl(`/projects/${project.slug}`)
    const projectsUrl = absoluteUrl("/projects")
    const jsonLd = {
        "@context": "https://schema.org",
        "@graph": [
            {
                "@type": "CreativeWork",
                "@id": `${pageUrl}#case-study`,
                name: `${project.title} case study`,
                description: project.description,
                url: pageUrl,
                image: {
                    "@type": "ImageObject",
                    url: absoluteUrl(project.image),
                    caption: project.imageAlt,
                },
                dateModified: project.verifiedAt,
                genre: "Software case study",
                about: {
                    "@type": "SoftwareApplication",
                    name: project.title,
                    applicationCategory: project.category,
                    operatingSystem: "Web",
                    url: project.demo,
                },
            },
            {
                "@type": "BreadcrumbList",
                "@id": `${pageUrl}#breadcrumbs`,
                itemListElement: [
                    { "@type": "ListItem", position: 1, name: "Home", item: absoluteUrl("/") },
                    { "@type": "ListItem", position: 2, name: "Projects", item: projectsUrl },
                    { "@type": "ListItem", position: 3, name: project.title, item: pageUrl },
                ],
            },
        ],
    }

    return (
        <ProjectShell>
        <script
            id="project-json-ld"
            type="application/ld+json"
            dangerouslySetInnerHTML={{ __html: serializeJsonLd(jsonLd) }}
        />
        <div className="min-h-screen bg-background relative overflow-hidden">
            {/* Background Elements */}
            <div className="absolute inset-0 bg-[url('/images/grid.svg')] opacity-[0.03] pointer-events-none" />
            <div className="fixed top-0 left-0 w-full h-32 bg-gradient-to-b from-background to-transparent z-10" />

            {/* Dynamic Atmosphere */}
            <div className="fixed top-0 right-0 w-[500px] h-[500px] bg-primary/10 blur-[100px] rounded-full pointer-events-none opacity-50 mix-blend-screen" />

            <main id="main-content" tabIndex={-1} className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 pt-28 pb-16 sm:pt-32 sm:pb-20 relative z-20">

                {/* Navigation */}
                <Link
                    href="/projects"
                    className="mb-12 inline-flex min-h-11 items-center gap-2 py-2 text-sm font-mono text-muted-foreground transition-colors hover:text-primary group"
                >
                    <ArrowLeft className="w-4 h-4 group-hover:-translate-x-1 transition-transform" />
                    Back to projects
                </Link>

                {/* Header Section */}
                <div className="grid gap-10 mb-16 lg:grid-cols-2 lg:gap-12 lg:mb-20 lg:items-center">
                    <div>
                        <div className="mb-6 flex flex-wrap items-center gap-3">
                            <span className="px-3 py-1 rounded-full border border-primary/20 bg-primary/5 text-primary text-xs font-mono uppercase tracking-wider">
                                {project.category}
                            </span>
                            <span className="px-3 py-1 rounded-full border border-white/10 bg-white/[0.03] text-white/55 text-xs font-mono uppercase tracking-wider">
                                {project.status}
                            </span>
                            {project.featured && (
                                <span className="px-3 py-1 rounded-full border border-yellow-500/20 bg-yellow-500/5 text-yellow-500 text-xs font-mono uppercase tracking-wider">
                                    Featured project
                                </span>
                            )}
                        </div>

                        <h1 className="text-4xl md:text-6xl font-display font-bold text-foreground mb-6 leading-tight">
                            {project.title}
                        </h1>

                        <p className="text-lg text-muted-foreground leading-relaxed mb-8 border-l-2 border-white/10 pl-6">
                            {project.description}
                        </p>

                        <div className="mb-8 rounded-2xl border border-white/10 bg-white/[0.025] p-4">
                            <p className="text-xs font-mono uppercase tracking-wider text-zinc-400">Primary role</p>
                            <p className="mt-2 text-sm text-zinc-300">{project.role}</p>
                        </div>

                        <div className="flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:gap-4">
                            {project.demo && (
                                <a href={project.demo} target="_blank" rel="noopener noreferrer" className="group flex min-h-12 items-center justify-center gap-2 rounded-full bg-primary px-6 py-3 font-medium text-primary-foreground transition-colors hover:bg-primary/90">
                                    View demo <ExternalLink className="w-4 h-4" aria-hidden="true" />
                                </a>
                            )}
                            {project.github && (
                                <a href={project.github} target="_blank" rel="noopener noreferrer" className="flex min-h-12 items-center justify-center gap-2 rounded-full border border-white/10 bg-white/5 px-6 py-3 font-medium text-white transition-colors hover:bg-white/10">
                                    View source <Github className="w-4 h-4" aria-hidden="true" />
                                </a>
                            )}
                        </div>
                    </div>

                    <div className="relative group rounded-2xl overflow-hidden border border-white/10 bg-zinc-900 shadow-2xl shadow-black/50 aspect-video">
                        <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent z-10" />
                        <Image
                            src={project.image}
                            alt={project.imageAlt}
                            fill
                            sizes="(min-width: 1024px) 50vw, 100vw"
                            priority
                            className="w-full h-full object-cover transform group-hover:scale-105 transition-transform duration-700"
                        />
                    </div>
                </div>

                {/* Deep Dive Content */}
                <div className="grid gap-12 lg:grid-cols-12">

                    {/* Sidebar: Tech Stack */}
                    <aside className="order-2 space-y-8 lg:order-1 lg:col-span-4" aria-label="Project details">
                        <div className="p-6 rounded-2xl bg-zinc-900/40 border border-white/5 lg:sticky lg:top-32">
                            <h2 className="text-sm font-mono uppercase text-zinc-400 mb-4 flex items-center gap-2">
                                <Layers className="w-4 h-4" aria-hidden="true" /> Technologies
                            </h2>
                            <div className="flex flex-wrap gap-2">
                                {project.technologies.map(tech => (
                                    <span key={tech} className="px-3 py-1.5 bg-black/40 border border-white/10 rounded-md text-xs text-zinc-300 font-mono">
                                        {tech}
                                    </span>
                                ))}
                            </div>

                            <div className="mt-8 border-t border-white/10 pt-6">
                                <h2 className="text-sm font-mono uppercase text-zinc-400 mb-4 flex items-center gap-2">
                                    <ShieldCheck className="w-4 h-4" aria-hidden="true" /> Evidence links and records
                                </h2>
                                <p className="mb-2 text-xs text-zinc-400">Reviewed {formatVerifiedDate(project.verifiedAt)}</p>
                                <p className="mb-4 text-xs leading-5 text-zinc-500">Public items open their source. Private records are identified but are not publicly accessible.</p>
                                <ul className="space-y-3">
                                    {project.evidence.map((item) => (
                                        <li key={`${item.source}-${item.label}`}>
                                            <EvidenceItem item={item} />
                                        </li>
                                    ))}
                                </ul>
                            </div>
                        </div>
                    </aside>

                    {/* Main Content: The Case Study */}
                    <div className="order-1 space-y-16 lg:order-2 lg:col-span-8">

                        {/* Context */}
                        {project.longDescription && (
                            <section>
                                <h2 className="text-2xl font-bold text-white mb-6 flex items-center gap-3">
                                    <span className="text-primary font-mono text-sm">01.</span> Context: the business need
                                </h2>
                                <div className="prose prose-invert prose-lg text-zinc-400">
                                    <p>{project.longDescription}</p>
                                </div>
                            </section>
                        )}

                        {/* Challenges */}
                        {project.challenges && (
                            <section>
                                <h2 className="text-2xl font-bold text-white mb-6 flex items-center gap-3">
                                    <span className="text-primary font-mono text-sm">02.</span> What needed to improve
                                </h2>
                                <ul className="space-y-4">
                                    {project.challenges.map((challenge: string, i: number) => (
                                        <li key={i} className="flex gap-4 items-start p-4 rounded-xl bg-white/[0.025] border border-white/10">
                                            <span className="mt-1 w-2 h-2 rounded-full bg-cyan-100/50 shrink-0" />
                                            <span className="text-zinc-300">{challenge}</span>
                                        </li>
                                    ))}
                                </ul>
                            </section>
                        )}

                        {/* Solutions */}
                        <section>
                            <h2 className="text-2xl font-bold text-white mb-6 flex items-center gap-3">
                                <span className="text-primary font-mono text-sm">03.</span> What I built
                            </h2>
                            <p className="text-lg leading-relaxed text-zinc-300">{project.solutionSummary}</p>
                            <details className="mt-6 border-y border-white/10">
                                <summary className="min-h-11 cursor-pointer py-3 text-sm font-medium text-cyan-100/85 hover:text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-primary">
                                    Technical details
                                </summary>
                                <ul className="space-y-3 pb-5">
                                    {project.solutions.map((solution: string, i: number) => (
                                        <li key={i} className="flex gap-3 items-start text-sm leading-relaxed text-zinc-400">
                                            <span className="mt-2 h-1.5 w-1.5 rounded-full bg-cyan-100/50 shrink-0" />
                                            <span>{solution}</span>
                                        </li>
                                    ))}
                                </ul>
                            </details>
                        </section>

                        {/* Results */}
                        {project.results && (
                            <section>
                                <h2 className="text-2xl font-bold text-white mb-6 flex items-center gap-3">
                                    <span className="text-primary font-mono text-sm">04.</span> What you can explore today
                                </h2>
                                <div className="p-6 rounded-2xl bg-gradient-to-br from-cyan-100/[0.08] to-white/[0.02] border border-cyan-100/15">
                                    <div className="flex items-start gap-4">
                                        <CheckCircle2 className="w-6 h-6 text-cyan-100/75 mt-1" />
                                        <p className="text-lg text-zinc-200">{project.results}</p>
                                    </div>
                                </div>
                            </section>
                        )}

                        {/* Next Project Navigation */}
                        <div className="pt-20 border-t border-white/5">
                            <div className="mb-4 flex items-center justify-between gap-4">
                                <p className="text-sm font-mono text-zinc-400">Next project</p>
                                <Link href="/projects" className="inline-flex min-h-11 items-center text-sm text-white/55 transition hover:text-white">
                                    Browse all work
                                </Link>
                            </div>
                            <Link
                                href={`/projects/${nextProject.slug}`}
                                className="group block p-6 rounded-2xl bg-zinc-900/40 border border-white/5 hover:bg-white/5 hover:border-primary/20 transition-all sm:p-8"
                            >
                                <div className="flex flex-col gap-6 sm:flex-row sm:items-center sm:justify-between">
                                    <div>
                                        <h2 className="text-2xl font-bold text-white mb-2 group-hover:text-primary transition-colors">
                                            {nextProject.title}
                                        </h2>
                                        <p className="text-muted-foreground">{nextProject.description}</p>
                                    </div>
                                    <div className="w-12 h-12 shrink-0 rounded-full bg-white/5 flex items-center justify-center group-hover:bg-primary group-hover:scale-110 transition-all">
                                        <ArrowLeft className="w-5 h-5 text-white rotate-180" />
                                    </div>
                                </div>
                            </Link>
                        </div>

                        <section className="overflow-hidden rounded-[2rem] border border-cyan-100/15 bg-gradient-to-br from-cyan-100/[0.09] via-white/[0.025] to-transparent px-6 py-9 sm:px-8 sm:py-10" aria-labelledby="project-contact-title">
                            <p className="text-xs font-mono uppercase tracking-[0.18em] text-cyan-100/60">Need something similar?</p>
                            <h2 id="project-contact-title" className="mt-4 text-3xl font-semibold tracking-[-0.035em] text-white">
                                Let&apos;s talk about your project.
                            </h2>
                            <p className="mt-4 max-w-xl leading-7 text-white/60">
                                Tell me what you want to build or improve. We can figure out what makes sense for your business.
                            </p>
                            <Link href="/#contact" className="liquid-sheen mt-7 inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-full bg-cyan-50 px-6 py-3 text-sm font-semibold text-[var(--observatory-graphite)] transition hover:bg-white sm:w-auto">
                                Discuss a similar project <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                            </Link>
                        </section>

                    </div>
                </div>

            </main>
        </div>
        </ProjectShell>
    )
}
