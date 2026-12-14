import { projects } from "@/data/projects"

const order=["mandalas-hostal","taylor-warner-digital","taller-caos","simbiosis","nomada-fantasma","guateraw-travel","open-narrative","not-your-money-laundry","nativa-market"]
export const catalogue=[...projects].sort((a,b)=>(order.indexOf(a.slug)<0?99:order.indexOf(a.slug))-(order.indexOf(b.slug)<0?99:order.indexOf(b.slug)))

export function archiveLink(slug:string){return "/projects#project-"+slug}
export function projectFromHash(hash:string){
 const slug=hash.startsWith("#project-")?hash.slice(9):""
 return catalogue.find(project=>project.slug===slug)?.slug
}
