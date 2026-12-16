import { MetadataRoute } from 'next'
import { projects } from '@/data/projects'
import { absoluteUrl } from '@/lib/site'
import { localizedPath, languageAlternates, type Locale } from '@/lib/i18n'
const publicPagesUpdatedAt=new Date('2026-12-15T00:00:00Z')
export default function sitemap(): MetadataRoute.Sitemap {
 const entries=[{path:'/',date:publicPagesUpdatedAt,priority:1},{path:'/projects',date:publicPagesUpdatedAt,priority:.8},{path:'/hiring',date:publicPagesUpdatedAt,priority:.7},...projects.map(project=>({path:`/projects/${project.slug}`,date:new Date(project.verifiedAt),priority:project.featured?.9:.7}))]
 return entries.flatMap(entry=>(['en','es'] as Locale[]).map(locale=>({url:absoluteUrl(localizedPath(locale,entry.path)),lastModified:entry.date,changeFrequency:'monthly' as const,priority:entry.priority,alternates:{languages:languageAlternates(locale,entry.path).languages}})))
}
