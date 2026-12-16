import { Metadata } from "next"
import { ProjectShell } from "@/components/layout/ProjectShell"
import { ProjectArchive } from "@/components/sections/projects/ProjectArchive"
import { localize, localizedPath, languageAlternates, type Locale } from "@/lib/i18n"
import { absoluteUrl } from "@/lib/site"

const socialImage = {
    url: "/social-preview-v2.png",
    width: 1200,
    height: 630,
    alt: "Pascal.dev projects",
}

export function archiveMetadata(locale:Locale): Metadata {
    const title=localize(locale,"Projects | Pascal.dev","Proyectos | Pascal.dev")
    const description=localize(locale,"Explore websites, custom applications, automation and AI projects from Pascal.dev.","Explora sitios web, aplicaciones a medida, automatización y proyectos de IA de Pascal.dev.")
    return {
    title,
    description,
    alternates: {
        ...languageAlternates(locale,"/projects"),
    },
    openGraph: {
        title,
        description,
        type: "website",
        url: absoluteUrl(localizedPath(locale,"/projects")),
        locale: locale === "es" ? "es_GT" : "en_US",
        siteName: "pascal.dev",
        images: [{...socialImage,alt:title}],
    },
    twitter: {
        card: "summary_large_image",
        title,
        description,
        images: [{...socialImage,alt:title}],
    },
}}

export function ProjectsPage({locale}: {locale:Locale}) {
    return (
        <ProjectShell locale={locale}>
            <ProjectArchive locale={locale} />
        </ProjectShell>
    )
}
