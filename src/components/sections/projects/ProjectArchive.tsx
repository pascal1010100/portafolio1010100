"use client"

import { useState } from "react"
import Image from "next/image"
import Link from "next/link"
import { ArrowUpRight, Github, Search, X } from "lucide-react"
import { projects } from "@/data/projects"
import styles from "./ProjectArchive.module.css"

const filters=["All","Websites","Applications","Automation","AI Integration"] as const
type Filter=typeof filters[number]
const classification:Record<string,readonly Filter[]>={
  "mandalas-hostal":["Websites","Automation"],
  "nativa-market":["Websites","Applications"],
  "open-narrative":["Applications","AI Integration"],
  "not-your-money-laundry":["Applications","Automation"],
  "nomada-fantasma":["Websites","Applications"],
  "guateraw-travel":["Websites"],
}
export function ProjectArchive(){
  const [searchQuery,setSearchQuery]=useState("")
  const [filter,setFilter]=useState<Filter>("All")
  const query=searchQuery.trim().toLowerCase()
  const filtered=projects.filter(project=>(filter==="All"||classification[project.slug]?.includes(filter))&&(!query||[project.title,project.description,project.category,...project.technologies].some(value=>value.toLowerCase().includes(query))))
  return <main id="main-content" tabIndex={-1} className={styles.archive}>
    <div className={styles.inner}>
      <header className={styles.intro}>
        <Link href="/" className={styles.back}>← Back to home</Link>
        <p className={styles.eyebrow}>PASCAL.DEV / SELECTED &amp; ARCHIVED WORK</p>
        <h1>Explore our projects<span>.</span></h1>
        <p>Real websites, applications, automation and AI tools. Discover what each project makes possible.</p>
      </header>
      <div className={styles.controls}>
        <div className={styles.filters} role="group" aria-label="Filter projects">
          {filters.map(item=><button key={item} type="button" aria-pressed={filter===item} onClick={()=>setFilter(item)}>{item}</button>)}
        </div>
        <div className={styles.search}>
          <label htmlFor="project-search" className="sr-only">Search projects by name, category, or technology</label>
          <Search size={17} aria-hidden="true"/>
          <input id="project-search" type="search" value={searchQuery} onChange={event=>setSearchQuery(event.target.value)} placeholder="Search projects"/>
          {searchQuery&&<button type="button" onClick={()=>setSearchQuery("")} aria-label="Clear project search"><X size={17}/></button>}
        </div>
      </div>
      <p className={styles.count} role="status">{filtered.length} of {projects.length} projects</p>
      <div className={styles.grid}>
        {filtered.map(project=><article key={project.slug} className={styles.project+" group"}>
          <Link href={"/projects/"+project.slug} className={styles.imageLink} aria-label={"Explore "+project.title}>
            <Image src={project.image} alt={project.imageAlt} fill sizes="(min-width:1024px) 44vw, 88vw" className={styles.image}/>
            <span aria-hidden="true" className={styles.imageArrow}><ArrowUpRight size={18}/></span>
          </Link>
          <div className={styles.meta}><span>{project.category}</span><span>{project.status}</span></div>
          <h2><Link href={"/projects/"+project.slug}>{project.title}</Link></h2>
          <p className={styles.description}>{project.description}</p>
          <div className={styles.actions}>
            <Link href={"/projects/"+project.slug} data-continuum-action="secondary" className={styles.caseLink}>View project <ArrowUpRight size={16} aria-hidden="true"/></Link>
            {project.demo&&<a aria-label={"Open "+project.title+" demo"} href={project.demo} target="_blank" rel="noopener noreferrer" className={styles.resource}>Visit site <ArrowUpRight size={15} aria-hidden="true"/></a>}
            {project.github&&<a aria-label={"Open "+project.title+" repository"} href={project.github} target="_blank" rel="noopener noreferrer" className={styles.resource}><Github size={15} aria-hidden="true"/> Source</a>}
          </div>
        </article>)}
      </div>
      {!filtered.length&&<div className={styles.empty}><p>No projects match your search.</p><button type="button" data-continuum-action="secondary" onClick={()=>{setSearchQuery("");setFilter("All")}}>Clear filters</button></div>}
      <section className={styles.contact} aria-labelledby="projects-contact-title">
        <div><h2 id="projects-contact-title">Have a project in mind<span>?</span></h2><p>Tell me what you want to improve.</p></div>
        <Link href="/#contact" data-continuum-action="primary" className={styles.caseLink}>Discuss a project <ArrowUpRight size={18} aria-hidden="true"/></Link>
      </section>
    </div>
  </main>
}
