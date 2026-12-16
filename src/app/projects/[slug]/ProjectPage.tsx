
import { localize, localizedPath, languageAlternates, type Locale } from "@/lib/i18n"

import { notFound } from "next/navigation"
import Link from "next/link"
import Image from "next/image"
import { ArrowLeft, ArrowUpRight, Github, ExternalLink, Layers, ShieldCheck, LockKeyhole } from "lucide-react"
import type { CSSProperties } from "react"
import { projectLight } from "@/components/sections/projects/projectLight"
import { catalogue, archiveLink } from "@/components/sections/projects/projectOrder"
import { ProjectTransitionLink } from "@/components/sections/projects/ProjectTransitionLink"
import styles from "./CaseStudy.module.css"
import { localizedStory } from "@/components/sections/projects/projectStories-es"
import { localizedProject } from "@/data/projects-es"
import { CaseJourney } from "@/components/sections/projects/CaseJourney"
import { CaseGallery } from "@/components/sections/projects/CaseGallery"
import { additionalViews, mobileOverviews } from "@/components/sections/projects/projectViews"
import { ProjectShell } from "@/components/layout/ProjectShell"
import { PRIVATE_PROJECT_EVIDENCE_SOURCE, projects, type ProjectEvidence } from "@/data/projects"
import { absoluteUrl } from "@/lib/site"

type ProjectPageProps = {
    params: Promise<{ slug: string }>
}

function formatVerifiedDate(value: string, locale: Locale) {
    return new Intl.DateTimeFormat(locale === "es" ? "es-GT" : "en-US", {
        day: "numeric",
        month: "short",
        year: "numeric",
        timeZone: "UTC",
    }).format(new Date(`${value}T00:00:00Z`))
}

function EvidenceItem({ item, locale }: { item: ProjectEvidence; locale: Locale }) {
    const t = (en:string,es:string)=>localize(locale,en,es)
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
                    {locale === "es" ? ({"Public product":"Producto público","Public source":"Código público","Private evidence":"Evidencia privada"})[item.source] : item.source}
                </span>
                <span className="mt-2 block text-xs leading-5 text-zinc-400">
                    {t("Supports:","Respalda:")} {item.supports}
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

export async function projectMetadata({ params, locale = "en" }: ProjectPageProps & {locale?: Locale}) {
    const { slug } = await params
    const source = projects.find((p) => p.slug === slug)
    const project = source && localizedProject(source,locale)

    if (!project) {
        return {
            title: localize(locale,"Project not found","Proyecto no encontrado"),
        }
    }

    const pageUrl = absoluteUrl(localizedPath(locale,`/projects/${project.slug}`))
    const absoluteImage = absoluteUrl(project.image)

    return {
        title: `${project.title} | Pascal.dev`,
        description: project.description,
        alternates: {
            ...languageAlternates(locale,`/projects/${project.slug}`),
        },
        openGraph: {
            title: project.title,
            description: project.description,
            type: "article",
            locale: locale === "es" ? "es_GT" : "en_US",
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


export async function ProjectPage({ params, locale = "en" }: ProjectPageProps & { locale?: Locale }) {
  const t = (en: string, es: string) => localize(locale, en, es)
    const { slug } = await params
    const source = projects.find((p) => p.slug === slug)
    const project = source && localizedProject(source,locale)
    const currentIndex = catalogue.findIndex((p) => p.slug === slug)
    const nextProject = localizedProject(catalogue[(currentIndex + 1) % catalogue.length],locale)

    if (!project) {
        notFound()
    }

    const story = localizedStory(project.slug,locale) ?? {headline:project.description,need:project.longDescription,build:project.solutionSummary,available:project.results,scope:project.status,journey:[]}
    const pageUrl = absoluteUrl(localizedPath(locale,`/projects/${project.slug}`))
    const projectsUrl = absoluteUrl(localizedPath(locale,"/projects"))
    const jsonLd = {
        "@context": "https://schema.org",
        "@graph": [
            {
                "@type": "CreativeWork",
                "@id": `${pageUrl}#case-study`,
                name: t(`${project.title} case study`,`Caso de estudio: ${project.title}`),
                inLanguage: locale,
                description: project.description,
                url: pageUrl,
                image: {
                    "@type": "ImageObject",
                    url: absoluteUrl(project.image),
                    caption: project.imageAlt,
                },
                dateModified: project.verifiedAt,
                genre: t("Software case study","Caso de estudio de software"),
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
                    { "@type": "ListItem", position: 1, name: t("Home","Inicio"), item: absoluteUrl(localizedPath(locale,"/")) },
                    { "@type": "ListItem", position: 2, name: t("Projects","Proyectos"), item: projectsUrl },
                    { "@type": "ListItem", position: 3, name: project.title, item: pageUrl },
                ],
            },
        ],
    }

    return (
        <ProjectShell locale={locale}>
        <script
            id="project-json-ld"
            type="application/ld+json"
            dangerouslySetInnerHTML={{ __html: serializeJsonLd(jsonLd) }}
        />
        <main id="main-content" tabIndex={-1} className={styles.caseStudy} data-case-pilot={project.slug==="simbiosis"?"simbiosis":undefined} style={{"--case-accent":projectLight[project.slug]??"#a0dbe8"} as CSSProperties}>
            <div className={styles.ambient} aria-hidden="true"><Image src={project.image} alt="" fill sizes="320px" className={styles.ambientImage}/></div>
            <div className={styles.inner}>
                <ProjectTransitionLink href={localizedPath(locale,archiveLink(project.slug))} slug={project.slug} className={styles.back}><ArrowLeft size={17} aria-hidden="true"/>{t(" Back to projects", " Volver a proyectos")}</ProjectTransitionLink>
                <header className={styles.hero}>
                    <div className={styles.heroCopy}>
                        <p className={styles.kicker}>{project.slug==="simbiosis"?t("Independent initiative / Digital experience","Iniciativa propia / Experiencia digital"):project.category}</p>
                        <h1>{project.title}<span aria-hidden="true">.</span></h1>
                        <p className={styles.description}>{project.slug==="simbiosis"?t("Two disciplines. One direction.","Dos disciplinas. Una dirección."):story.headline}</p>
                        {project.slug==="simbiosis"&&<p className={styles.pilotLead}>{t("A digital experience that makes business consulting and technology easy to explore, together.","Una experiencia digital para explorar consultoría empresarial y tecnología de forma conjunta.")}</p>}
                        <p className={styles.status}><i aria-hidden="true"/>{project.slug==="open-narrative"?t("Historical project","Proyecto histórico"):project.slug==="taller-caos"?t("Design concept","Concepto de diseño"):project.slug==="simbiosis"?t("Independent initiative","Iniciativa independiente"):project.slug==="nativa-market"?t("Archived store demo","Demo de tienda archivada"):t("Public website","Sitio público")}</p>
                        <div className={styles.actions}>
                            {project.demo&&<a href={project.demo} target="_blank" rel="noopener noreferrer" data-continuum-action="primary" className={styles.action}>{project.slug==="nativa-market"?t("View demo","Ver demo"):t("Visit website","Visitar sitio")} <ExternalLink size={16} aria-hidden="true"/></a>}
                            {project.github&&<a href={project.github} target="_blank" rel="noopener noreferrer" data-continuum-action="secondary" className={styles.action}>{t("View source ", "Ver código ")}<Github size={16} aria-hidden="true"/></a>}
                            <Link href="#case-context" data-continuum-action="quiet" className={styles.action}>{t("Explore the case ", "Explorar el caso ")}<span aria-hidden="true">↓</span></Link>
                        </div>
                    </div>
                    <CaseGallery locale={locale} slug={project.slug} index={currentIndex+1} total={projects.length} views={[{label:t("Overview","Vista general"),src:project.image,alt:project.imageAlt,mobile:mobileOverviews[project.slug]},...(additionalViews[project.slug]??[])]}/>
                </header>
                <section id="case-context" className={styles.narrative} aria-label={t("Project story", "Historia del proyecto")}>
                    {project.slug==="simbiosis"&&<div className={styles.pilotStoryHeader}><p className={styles.chapterIndex}>{t("The design behind Simbiosis", "El diseño detrás de Simbiosis")}</p><h2>{t("Make two disciplines feel like one.", "Unir dos disciplinas en una experiencia.")}</h2><p>{t("From understanding a business to finding the right support.", "De entender un negocio a encontrar el apoyo adecuado.")}</p></div>}
                    <div className={styles.storyIntro}>
                        <div className={styles.storyBlock}>
                            <p className={styles.chapterIndex}>{t("01 / The need", "01 / La necesidad")}</p>
                            <h2>{t("The challenge", "El reto")}</h2>
                            <p>{project.slug==="simbiosis"?t("Two distinct services can be hard to understand as one offer. Simbiosis needed a clear starting point for each business.","Dos servicios distintos pueden ser difíciles de comprender como una sola oferta. Simbiosis necesitaba un punto de partida claro para cada negocio."):story.need}</p>
                        </div>
                        <div className={styles.storyBlock}>
                            <p className={styles.chapterIndex}>{t("02 / The solution", "02 / La solución")}</p>
                            <h2>{t("What I built", "Lo que construí")}</h2>
                            <p>{project.slug==="simbiosis"?t("A single experience that introduces the business needs, brings the two disciplines together and opens a path to a conversation.","Una sola experiencia que presenta las necesidades empresariales, reúne ambas disciplinas y abre el camino a una conversación."):story.build}</p>
                        </div>
                    </div>
                    {story.journey.length>0&&<CaseJourney locale={locale} slug={project.slug} steps={story.journey} historic={project.slug==="open-narrative"||project.slug==="not-your-money-laundry"||project.slug==="nativa-market"}/>}
                    <div className={styles.storyResult}>
                        <div><p className={styles.chapterIndex}>{t("03 / Today", "03 / Hoy")}</p><h2>{t("What you can explore today", "Qué puedes explorar hoy")}</h2></div>
                        <div><p>{story.available}</p><p className={styles.scope}>{story.scope}</p></div>
                    </div>
                </section>
                <aside data-language-anchor="case-details" className={styles.detailsDisclosure} aria-label={t("Project details", "Detalles del proyecto")}>
                    <details>
                        <summary><span>{t("Behind the project", "Detrás del proyecto")}</span><span className={styles.disclosureNote}>{t("Technical details & verification", "Detalles técnicos y verificación")}</span></summary>
                        <div className={styles.detailContent}>
                            <div className={styles.role}><span>{t("My contribution", "Mi contribución")}</span><p>{project.role}</p></div>
                            <div className={styles.detailsGrid}>
                                <div>
                                    <h2><Layers size={16} aria-hidden="true"/>{t(" Technologies", " Tecnologías")}</h2>
                                    <div className={styles.technologies}>{project.technologies.map(tech=><span key={tech}>{tech}</span>)}</div>
                                    <h2 className={styles.detailHeading}>{t("Technical details", "Detalles técnicos")}</h2>
                                    <ul className={styles.implementation}>{project.solutions.map(solution=><li key={solution}>{solution}</li>)}</ul>
                                    <h2 className={styles.detailHeading}>{t("Original requirements", "Requisitos originales")}</h2>
                                    <p className={styles.note}>{project.longDescription}</p>
                                    <ul className={styles.implementation}>{project.challenges.map(challenge=><li key={challenge}>{challenge}</li>)}</ul>
                                    <h2 className={styles.detailHeading}>{t("Verification notes", "Notas de verificación")}</h2>
                                    <p className={styles.note}>{project.results}</p>
                                </div>
                                <div className={styles.evidence}>
                                    <h2><ShieldCheck size={16} aria-hidden="true"/>{t(" Evidence links and records", " Enlaces y registros de evidencia")}</h2>
                                    <p className={styles.date}>{t("Reviewed","Revisado el")} {formatVerifiedDate(project.verifiedAt,locale)}</p>
                                    <p className={styles.note}>{t("Public items open their source. Private records are identified but are not publicly accessible.", "Los elementos públicos abren su fuente. Los registros privados se identifican, pero no son de acceso público.")}</p>
                                    <ul>{project.evidence.map(item=><li key={item.source+"-"+item.label}><EvidenceItem locale={locale} item={item}/></li>)}</ul>
                                </div>
                            </div>
                        </div>
                    </details>
                </aside>
                <section data-language-anchor="case-contact" className={styles.contact} aria-labelledby="project-contact-title">
                    <div><p className={styles.kicker}>{t("Need something similar?", "¿Necesitas algo similar?")}</p><h2 id="project-contact-title">{t("Let's talk about your project.", "Hablemos de tu proyecto.")}</h2><p>{t("Tell me what you want to build or improve.", "Cuéntame qué quieres construir o mejorar.")}</p></div>
                    <Link href={localizedPath(locale,"/#contact")} data-continuum-action="primary" className={styles.action}>{t("Discuss a similar project ", "Hablemos de un proyecto similar ")}<ArrowUpRight size={17} aria-hidden="true"/></Link>
                </section>
                <section data-language-anchor="case-next" className={styles.next}>
                    <div className={styles.nextTop}><span>{t("Next project", "Siguiente proyecto")}</span><Link href={localizedPath(locale,"/projects")} data-continuum-action="quiet">{t("Browse all work", "Ver todos los proyectos")}</Link></div>
                    <ProjectTransitionLink href={localizedPath(locale,"/projects/"+nextProject.slug)} slug={nextProject.slug} className={styles.nextLink}>
                        <div className={styles.nextImage} data-project-cover={nextProject.slug}><Image src={nextProject.image} alt="" fill sizes="(min-width:768px) 40vw, 88vw" className={styles.image}/></div>
                        <div><p>{nextProject.category}</p><h2>{nextProject.title}</h2><span className={styles.nextArrow}><ArrowUpRight size={24} aria-hidden="true"/></span></div>
                    </ProjectTransitionLink>
                </section>
            </div>
        </main>
        </ProjectShell>
    )
}
