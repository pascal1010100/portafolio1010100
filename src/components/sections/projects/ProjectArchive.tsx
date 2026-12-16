"use client"
import { localize, localizedPath, serviceLabel, type Locale } from "@/lib/i18n"


import { useEffect, useId, useRef, useState } from "react"
import type { CSSProperties, KeyboardEvent, PointerEvent } from "react"
import Image, { getImageProps } from "next/image"
import Link from "next/link"
import { ArrowLeft, ArrowRight, ArrowUpRight, Github, Search, X } from "lucide-react"
import { AnimatePresence, motion, useIsPresent, useMotionValue, useSpring, useTransform, useReducedMotion } from "framer-motion"
import { localizedProject } from "@/data/projects-es"
import { projects } from "@/data/projects"
import { serviceThemes } from "@/app/lab/continuum-hero/serviceThemes"
import styles from "./ProjectArchive.module.css"
import { projectLight } from "./projectLight"
import { catalogue, projectFromHash } from "./projectOrder"
import { ProjectTransitionLink } from "./ProjectTransitionLink"

const filters=["All","Websites","Applications","Automation","AI Integration"] as const
type Filter=typeof filters[number]
const classification:Record<string,readonly Filter[]>={
  "mandalas-hostal":["Websites","Automation"],
  "nativa-market":["Websites","Applications"],
  "open-narrative":["AI Integration","Applications"],
  "not-your-money-laundry":["Automation","Applications"],
  "nomada-fantasma":["Websites","Applications"],
  "guateraw-travel":["Websites"],
  "taylor-warner-digital":["Websites"],
  "taller-caos":["Websites","Applications"],
  "simbiosis":["Websites"],
}
const pad=(n:number)=>String(n).padStart(2,"0")
const coverSizes="(min-width:1024px) 64vw, 88vw"
// Optical accents selected from the individual project palettes, not service categories.

function Cover({project,reduced}:{project:typeof projects[number];reduced:boolean}){
 const present=useIsPresent()
 return <motion.div className={styles.coverLayer} data-cover-active={present?"true":"false"} aria-hidden={!present}
   initial={reduced?false:{opacity:0,scale:1.018}} animate={{opacity:1,scale:1}} exit={{opacity:0,scale:.992}}
   transition={{duration:reduced?0:.48,ease:[.22,1,.36,1]}}>
   <Image src={project.image} alt={present?project.imageAlt:""} fill sizes={coverSizes} className={styles.image} draggable={false} priority={project.slug==="mandalas-hostal"}/>
 </motion.div>
}

export function ProjectArchive({locale = "en"}: {locale?: Locale}){
  const t = (en: string, es: string) => localize(locale, en, es)
  const [searchQuery,setSearchQuery]=useState("")
  const [filter,setFilter]=useState<Filter>("All")
  const [selected,setSelected]=useState(catalogue[0].slug)
  useEffect(()=>{
    const restore=()=>{const slug=projectFromHash(window.location.hash);if(slug){setSelected(slug);setFilter("All");setSearchQuery("")}}
    restore();window.addEventListener("hashchange",restore);return()=>window.removeEventListener("hashchange",restore)
  },[])
  const reduced=useReducedMotion()??false
  const id=useId()
  const tabs=useRef<Record<string,HTMLButtonElement|null>>({})
  const rail=useRef<HTMLDivElement>(null)
  const gesture=useRef<{id:number;x:number;y:number}|null>(null)
  const suppressClick=useRef(false)
  const warmed=useRef(new Set<string>())
  const query=searchQuery.trim().toLowerCase()
  const localizedCatalogue = catalogue.map(project=>localizedProject(project,locale))
  const filtered=localizedCatalogue.filter(project=>(filter==="All"||classification[project.slug]?.includes(filter))&&(!query||[project.title,project.description,project.category,...project.technologies].some(value=>value.toLowerCase().includes(query))))
  const current=filtered.find(project=>project.slug===selected)??filtered[0]
  const index=current?filtered.findIndex(project=>project.slug===current.slug):0
  // Warm only the immediate neighbours using the same optimized image candidates as the stage.
  const neighbours=filtered.length>1?[filtered[(index+1)%filtered.length].image,filtered[(index+filtered.length-1)%filtered.length].image]:[]
  const nextCover=neighbours[0],previousCover=neighbours[1]
  useEffect(()=>{
    let timer:number|undefined
    const warm=()=>{
      timer=window.setTimeout(()=>{
        for(const src of [nextCover,previousCover]){
          if(!src||warmed.current.has(src))continue
          const {props}=getImageProps({src,alt:"",fill:true,sizes:coverSizes})
          const image=new window.Image();image.decoding="async";image.fetchPriority="low"
          image.sizes=props.sizes??coverSizes;image.srcset=props.srcSet??"";image.src=props.src
          warmed.current.add(src)
          image.onerror=()=>warmed.current.delete(src)
        }
      },350)
    }
    if(document.readyState==="complete")warm()
    else window.addEventListener("load",warm,{once:true})
    return()=>{window.removeEventListener("load",warm);if(timer!==undefined)window.clearTimeout(timer)}
  },[nextCover,previousCover])
  useEffect(()=>{const tab=current&&tabs.current[current.slug];const strip=rail.current;if(!tab||!strip)return;const offset=tab.offsetLeft-(strip.clientWidth-tab.clientWidth)/2;strip.scrollTo({left:Math.max(0,offset),behavior:reduced?"instant":"smooth"})},[current?.slug,reduced])
  const accent=projectLight[current?.slug??""]??serviceThemes.find(theme=>theme.tab===classification[current?.slug??""]?.[0])?.color??"#a0dbe8"
  const px=useMotionValue(0),py=useMotionValue(0)
  const sx=useSpring(px,{stiffness:120,damping:24,mass:.85}),sy=useSpring(py,{stiffness:120,damping:24,mass:.85})
  const rotateX=useTransform(sy,[-1,1],[3,-3]),rotateY=useTransform(sx,[-1,1],[-4,4])
  const lightX=useTransform(sx,[-1,1],["28%","72%"]),lightY=useTransform(sy,[-1,1],["25%","75%"])
  const glare=useTransform([lightX,lightY],([x,y])=>`radial-gradient(ellipse at ${x} ${y},rgba(220,239,250,.09),transparent 60%)`)
  function point(event:PointerEvent<HTMLDivElement>){
    if(reduced||event.pointerType!=="mouse")return
    const rect=event.currentTarget.getBoundingClientRect()
    px.set(2*(event.clientX-rect.left)/rect.width-1)
    py.set(2*(event.clientY-rect.top)/rect.height-1)
  }
  function move(next:number,focus=false){
    const project=filtered[(next+filtered.length)%filtered.length]
    if(!project)return
    setSelected(project.slug)
    if(focus)tabs.current[project.slug]?.focus({preventScroll:true})
  }
  function beginGesture(event:PointerEvent<HTMLDivElement>){
    suppressClick.current=false
    if(event.pointerType!=="touch"||!event.isPrimary)return
    gesture.current={id:event.pointerId,x:event.clientX,y:event.clientY}
  }
  function endGesture(event:PointerEvent<HTMLDivElement>){
    const start=gesture.current;gesture.current=null
    if(!start||start.id!==event.pointerId||filtered.length<2)return
    const dx=event.clientX-start.x,dy=event.clientY-start.y
    if(Math.abs(dx)<44||Math.abs(dx)<Math.abs(dy)*1.5)return
    suppressClick.current=true
    move(index+(dx<0?1:-1))
  }
  function key(event:KeyboardEvent<HTMLButtonElement>,i:number){
    let next=i
    if(event.key==="ArrowDown"||event.key==="ArrowRight")next=i+1
    else if(event.key==="ArrowUp"||event.key==="ArrowLeft")next=i-1
    else if(event.key==="Home")next=0
    else if(event.key==="End")next=filtered.length-1
    else return
    event.preventDefault();move(next,true)
  }
  return <main id="main-content" tabIndex={-1} className={styles.archive} style={{"--archive-accent":accent} as CSSProperties}>
    <div className={styles.inner}>
      <header className={styles.intro}>
        <div>
          <Link href={localizedPath(locale,"/")} className={styles.back}><ArrowLeft size={15} aria-hidden="true"/>{t(" Back to home", " Volver al inicio")}</Link>
          <p className={styles.eyebrow}>{t("PASCAL.DEV / WORK", "PASCAL.DEV / PROYECTOS")}</p>
          <h1>{t("Explore our projects", "Explora nuestros proyectos")}<span>.</span></h1>
        </div>
        <p className={styles.lead}>{t("Explore what we've built. Choose a project to discover the idea, the solution and the real product.", "Explora lo que hemos construido. Elige un proyecto para conocer la idea, la solución y el producto real.")}</p>
      </header>
      <div className={styles.controls}>
        <div className={styles.filters} role="group" aria-label={t("Filter projects", "Filtrar proyectos")}>
          {filters.map(item=><button key={item} type="button" aria-pressed={filter===item} onClick={()=>setFilter(item)}>{serviceLabel(locale,item)}</button>)}
        </div>
        <div className={styles.search}>
          <label htmlFor="project-search" className="sr-only">{t("Search projects by name, category, or technology", "Buscar proyectos por nombre, categoría o tecnología")}</label>
          <Search size={17} aria-hidden="true"/>
          <input id="project-search" type="search" value={searchQuery} onChange={event=>setSearchQuery(event.target.value)} placeholder={t("Search projects", "Buscar proyectos")}/>
          {searchQuery&&<button type="button" onClick={()=>setSearchQuery("")} aria-label={t("Clear project search", "Borrar búsqueda")}><X size={17}/></button>}
        </div>
      </div>
      {current?<div className={styles.explorer} data-archive-explorer>
        <aside className={styles.index}>
          <div className={styles.indexHeader}><span>{t("ALL WORK", "TODOS LOS PROYECTOS")}</span><span role="status">{filtered.length} {t("of","de")} {projects.length} {t("projects","proyectos")}</span></div>
          <div ref={rail} role="tablist" aria-label={t("Project index", "Índice de proyectos")} className={styles.tabs}>
            {filtered.map((project,i)=><button key={project.slug} ref={node=>{tabs.current[project.slug]=node}} role="tab" type="button" id={id+"-"+project.slug} aria-controls={id+"-panel"} aria-selected={current.slug===project.slug} tabIndex={current.slug===project.slug?0:-1} onClick={()=>setSelected(project.slug)} onKeyDown={event=>key(event,i)} className={styles.tab} aria-label={project.title}>
              {current.slug===project.slug&&<motion.span aria-hidden="true" className={styles.indicator} layoutId={id+"-selection"} transition={reduced?{duration:0}:{type:"spring",stiffness:155,damping:25,mass:.9}}/>}
              <span className={styles.thumbnail} aria-hidden="true"><Image src={project.image} alt="" fill sizes="160px" className={styles.thumbImage}/><span className={styles.number}>{pad(catalogue.findIndex(p=>p.slug===project.slug)+1)}</span></span>
              <span className={styles.tabText}>{project.title}</span>
            </button>)}
          </div>
        </aside>
        <article role="tabpanel" id={id+"-panel"} aria-labelledby={id+"-"+current.slug} className={styles.stage+" group"} data-archive-stage data-language-anchor="archive-current" data-project={current.slug}>
          <motion.div aria-hidden="true" className={styles.field} data-archive-light animate={{backgroundColor:accent}} transition={{duration:reduced?0:.65}}/>
          <div className={styles.screenTop}><span><i/> {current.category}</span><span>{pad(index+1)} / {pad(filtered.length)}</span></div>
          <div className={styles.visual} data-archive-gesture onPointerDown={beginGesture} onPointerUp={endGesture} onPointerCancel={()=>{gesture.current=null}} onPointerMove={point} onPointerLeave={()=>{px.set(0);py.set(0)}} onClickCapture={event=>{if(suppressClick.current&&event.detail!==0){event.preventDefault();event.stopPropagation();suppressClick.current=false}}}>
            <div aria-hidden="true" className={styles.projectAtmosphere}>
              <AnimatePresence initial={false}>{<motion.div key={current.slug} className={styles.ambientLayer} initial={reduced?false:{opacity:0}} animate={{opacity:.48}} exit={{opacity:0}} transition={{duration:reduced?0:.6}}><Image src={current.image} alt="" fill sizes="320px" className={styles.atmosphereImage}/></motion.div>}</AnimatePresence>
            </div>
            <motion.div className={styles.screen} data-archive-camera data-project-cover={current.slug} style={reduced?{}:{transformPerspective:1400,rotateX,rotateY}}>
              <ProjectTransitionLink href={localizedPath(locale,"/projects/"+current.slug)} slug={current.slug} aria-label={t("Explore ","Explorar ")+current.title} className={styles.imageLink}>
                {reduced?<Image src={current.image} alt={current.imageAlt} fill sizes={coverSizes} className={styles.image} draggable={false} data-cover-active="true"/>:<AnimatePresence initial={false}><Cover key={current.slug} project={current} reduced={reduced}/></AnimatePresence>}
              </ProjectTransitionLink>
              <motion.div aria-hidden="true" className={styles.glare} style={reduced?{opacity:0}:{background:glare}}/>
            </motion.div>
          </div>
          <div className={styles.screenBottom}>
            <span><span className={styles.desktopHint}>{t("Explore the project", "Explorar el proyecto")}</span><span className={styles.touchHint}>{t("Swipe to explore", "Desliza para explorar")}</span></span>
            <div className={styles.stepper}>
              <button type="button" aria-label={t("Previous project", "Proyecto anterior")} disabled={filtered.length<2} onClick={()=>move(index-1)}><ArrowLeft size={18}/></button>
              <button type="button" aria-label={t("Next project", "Proyecto siguiente")} disabled={filtered.length<2} onClick={()=>move(index+1)}><ArrowRight size={18}/></button>
            </div>
          </div>
          <motion.div key={current.slug+"-copy"} className={styles.copy} initial={reduced?false:{opacity:.6,y:5}} animate={{opacity:1,y:0}} transition={reduced?{duration:0}:{duration:.35}}>
            <p className={styles.category}>{current.status}</p>
            <h2><ProjectTransitionLink href={localizedPath(locale,"/projects/"+current.slug)} slug={current.slug}>{current.title}</ProjectTransitionLink></h2>
            <p className={styles.description}>{current.description}</p>
            <div className={styles.actions}>
              <ProjectTransitionLink href={localizedPath(locale,"/projects/"+current.slug)} slug={current.slug} data-continuum-action="primary" className={styles.caseLink}>{t("View project","Ver proyecto")} <ArrowUpRight size={16} aria-hidden="true"/></ProjectTransitionLink>
              {current.demo&&<a aria-label={t("Open ","Abrir ")+current.title+t(" demo"," demo")} href={current.demo} target="_blank" rel="noopener noreferrer" data-continuum-action="secondary" className={styles.caseLink}>{current.slug==="nativa-market"?t("Explore demo","Explorar demo"):t("Visit website","Visitar sitio")} <ArrowUpRight size={15} aria-hidden="true"/></a>}
              {current.github&&<a aria-label={t("Open ","Abrir ")+current.title+t(" repository"," repositorio")} href={current.github} target="_blank" rel="noopener noreferrer" className={styles.resource}><Github size={15} aria-hidden="true"/> {t("Source","Código")}</a>}
            </div>
          </motion.div>
        </article>
      </div>:<div className={styles.empty}><p role="status">{t("No projects match your search.", "Ningún proyecto coincide con tu búsqueda.")}</p><button type="button" data-continuum-action="secondary" onClick={()=>{setSearchQuery("");setFilter("All")}}>{t("Clear filters", "Limpiar filtros")}</button></div>}
      <section data-language-anchor="archive-contact" className={styles.contact} aria-labelledby="projects-contact-title">
        <div><h2 id="projects-contact-title">{t("Have a project in mind", "¿Tienes un proyecto en mente")}<span>?</span></h2><p>{t("Tell me what you want to improve.", "Cuéntame qué quieres mejorar.")}</p></div>
        <Link href={localizedPath(locale,"/#contact")} data-continuum-action="secondary" className={styles.caseLink}>{t("Discuss a project","Hablemos de un proyecto")} <ArrowUpRight size={18} aria-hidden="true"/></Link>
      </section>
    </div>
  </main>
}
