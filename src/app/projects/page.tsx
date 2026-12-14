import { Metadata } from "next"
import { ProjectShell } from "@/components/layout/ProjectShell"
import { ProjectArchive } from "@/components/sections/projects/ProjectArchive"
import { absoluteUrl } from "@/lib/site"

const socialImage = {
    url: "/social-preview-v2.png",
    width: 1200,
    height: 630,
    alt: "Pascal.dev projects",
}

export const metadata: Metadata = {
    title: "Projects | Pascal.dev",
    description: "Explore websites, custom applications, automation and AI projects from Pascal.dev.",
    alternates: {
        canonical: absoluteUrl("/projects"),
    },
    openGraph: {
        title: "Projects | Pascal.dev",
        description: "Explore websites, custom applications, automation and AI projects from Pascal.dev.",
        type: "website",
        url: absoluteUrl("/projects"),
        siteName: "pascal.dev",
        images: [socialImage],
    },
    twitter: {
        card: "summary_large_image",
        title: "Projects | Pascal.dev",
        description: "Explore websites, custom applications, automation and AI projects from Pascal.dev.",
        images: [socialImage],
    },
}

export default function ProjectsPage() {
    return (
        <ProjectShell>
            <ProjectArchive />
        </ProjectShell>
    )
}
