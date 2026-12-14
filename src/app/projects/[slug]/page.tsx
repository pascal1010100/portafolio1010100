
import { notFound } from "next/navigation"
import Link from "next/link"
import Image from "next/image"
import { ArrowLeft, ArrowUpRight, Github, ExternalLink, Layers, ShieldCheck, LockKeyhole } from "lucide-react"
import type { CSSProperties } from "react"
import { projectLight } from "@/components/sections/projects/projectLight"
import { catalogue, archiveLink } from "@/components/sections/projects/projectOrder"
import { ProjectTransitionLink } from "@/components/sections/projects/ProjectTransitionLink"
import styles from "./CaseStudy.module.css"
import { projectStories } from "@/components/sections/projects/projectStories"
import { CaseJourney } from "@/components/sections/projects/CaseJourney"
import { CaseGallery } from "@/components/sections/projects/CaseGallery"
import { additionalViews, mobileOverviews } from "@/components/sections/projects/projectViews"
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
    const currentIndex = catalogue.findIndex((p) => p.slug === slug)
    const nextProject = catalogue[(currentIndex + 1) % catalogue.length]

    if (!project) {
        notFound()
    }

    const story = projectStories[project.slug] ?? {headline:project.description,need:project.longDescription,build:project.solutionSummary,available:project.results,scope:project.status,journey:[]}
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
                    ...(project.demo ? { url: project.demo } : {}),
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
        <main id="main-content" tabIndex={-1} className={styles.caseStudy} data-case-pilot={project.slug==="simbiosis"?"simbiosis":undefined} style={{"--case-accent":projectLight[project.slug]??"#a0dbe8"} as CSSProperties}>
            <div className={styles.ambient} aria-hidden="true"><Image src={project.image} alt="" fill sizes="320px" className={styles.ambientImage}/></div>
            <div className={styles.inner}>
                <ProjectTransitionLink href={archiveLink(project.slug)} slug={project.slug} className={styles.back}><ArrowLeft size={17} aria-hidden="true"/> Back to projects</ProjectTransitionLink>
                <header className={styles.hero}>
                    <div className={styles.heroCopy}>
                        <p className={styles.kicker}>{project.slug==="simbiosis"?"Independent initiative / Digital experience":project.category}</p>
                        <h1>{project.title}<span aria-hidden="true">.</span></h1>
                        <p className={styles.description}>{project.slug==="simbiosis"?"Two disciplines. One direction.":story.headline}</p>
                        {project.slug==="simbiosis"&&<p className={styles.pilotLead}>A digital experience that makes business consulting and technology easy to explore, together.</p>}
                        <p className={styles.status}><i aria-hidden="true"/>{project.slug==="open-narrative"?"Historical project":project.slug==="taller-caos"?"Design concept":project.slug==="simbiosis"?"Independent initiative":project.slug==="nativa-market"?"Archived store demo":"Public website"}</p>
                        <div className={styles.actions}>
                            {project.demo&&<a href={project.demo} target="_blank" rel="noopener noreferrer" data-continuum-action="primary" className={styles.action}>{project.status.includes("demo")?"View demo":"Visit website"} <ExternalLink size={16} aria-hidden="true"/></a>}
                            {project.github&&<a href={project.github} target="_blank" rel="noopener noreferrer" data-continuum-action="secondary" className={styles.action}>View source <Github size={16} aria-hidden="true"/></a>}
                            <Link href="#case-context" data-continuum-action="quiet" className={styles.action}>Explore the case <span aria-hidden="true">↓</span></Link>
                        </div>
                    </div>
                    <CaseGallery slug={project.slug} index={currentIndex+1} total={projects.length} views={[{label:"Overview",src:project.image,alt:project.imageAlt,mobile:mobileOverviews[project.slug]},...(additionalViews[project.slug]??[])]}/>
                </header>
                <section id="case-context" className={styles.narrative} aria-label="Project story">
                    {project.slug==="simbiosis"&&<div className={styles.pilotStoryHeader}><p className={styles.chapterIndex}>The design behind Simbiosis</p><h2>Make two disciplines feel like one.</h2><p>From understanding a business to finding the right support.</p></div>}
                    <div className={styles.storyIntro}>
                        <div className={styles.storyBlock}>
                            <p className={styles.chapterIndex}>01 / The need</p>
                            <h2>The challenge</h2>
                            <p>{project.slug==="simbiosis"?"Two distinct services can be hard to understand as one offer. Simbiosis needed a clear starting point for each business.":story.need}</p>
                        </div>
                        <div className={styles.storyBlock}>
                            <p className={styles.chapterIndex}>02 / The solution</p>
                            <h2>What I built</h2>
                            <p>{project.slug==="simbiosis"?"A single experience that introduces the business needs, brings the two disciplines together and opens a path to a conversation.":story.build}</p>
                        </div>
                    </div>
                    {story.journey.length>0&&<CaseJourney slug={project.slug} steps={story.journey} historic={project.slug==="open-narrative"||project.slug==="not-your-money-laundry"||project.slug==="nativa-market"}/>}
                    <div className={styles.storyResult}>
                        <div><p className={styles.chapterIndex}>03 / Today</p><h2>What you can explore today</h2></div>
                        <div><p>{story.available}</p><p className={styles.scope}>{story.scope}</p></div>
                    </div>
                </section>
                <aside className={styles.detailsDisclosure} aria-label="Project details">
                    <details>
                        <summary><span>Behind the project</span><span className={styles.disclosureNote}>Technical details &amp; verification</span></summary>
                        <div className={styles.detailContent}>
                            <div className={styles.role}><span>My contribution</span><p>{project.role}</p></div>
                            <div className={styles.detailsGrid}>
                                <div>
                                    <h2><Layers size={16} aria-hidden="true"/> Technologies</h2>
                                    <div className={styles.technologies}>{project.technologies.map(tech=><span key={tech}>{tech}</span>)}</div>
                                    <h2 className={styles.detailHeading}>Technical details</h2>
                                    <ul className={styles.implementation}>{project.solutions.map(solution=><li key={solution}>{solution}</li>)}</ul>
                                    <h2 className={styles.detailHeading}>Original requirements</h2>
                                    <p className={styles.note}>{project.longDescription}</p>
                                    <ul className={styles.implementation}>{project.challenges.map(challenge=><li key={challenge}>{challenge}</li>)}</ul>
                                    <h2 className={styles.detailHeading}>Verification notes</h2>
                                    <p className={styles.note}>{project.results}</p>
                                </div>
                                <div className={styles.evidence}>
                                    <h2><ShieldCheck size={16} aria-hidden="true"/> Evidence links and records</h2>
                                    <p className={styles.date}>Reviewed {formatVerifiedDate(project.verifiedAt)}</p>
                                    <p className={styles.note}>Public items open their source. Private records are identified but are not publicly accessible.</p>
                                    <ul>{project.evidence.map(item=><li key={item.source+"-"+item.label}><EvidenceItem item={item}/></li>)}</ul>
                                </div>
                            </div>
                        </div>
                    </details>
                </aside>
                <section className={styles.contact} aria-labelledby="project-contact-title">
                    <div><p className={styles.kicker}>Need something similar?</p><h2 id="project-contact-title">Let&apos;s talk about your project.</h2><p>Tell me what you want to build or improve.</p></div>
                    <Link href="/#contact" data-continuum-action="primary" className={styles.action}>Discuss a similar project <ArrowUpRight size={17} aria-hidden="true"/></Link>
                </section>
                <section className={styles.next}>
                    <div className={styles.nextTop}><span>Next project</span><Link href="/projects" data-continuum-action="quiet">Browse all work</Link></div>
                    <ProjectTransitionLink href={"/projects/"+nextProject.slug} slug={nextProject.slug} className={styles.nextLink}>
                        <div className={styles.nextImage} data-project-cover={nextProject.slug}><Image src={nextProject.image} alt="" fill sizes="(min-width:768px) 40vw, 88vw" className={styles.image}/></div>
                        <div><p>{nextProject.category}</p><h2>{nextProject.title}</h2><span className={styles.nextArrow}><ArrowUpRight size={24} aria-hidden="true"/></span></div>
                    </ProjectTransitionLink>
                </section>
            </div>
        </main>
        </ProjectShell>
    )
}
