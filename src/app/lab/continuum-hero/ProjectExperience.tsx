"use client"

import { useId, useRef, useState } from "react"
import type { KeyboardEvent } from "react"
import Link from "next/link"
import Image from "next/image"
import { ArrowUpRight } from "lucide-react"
import { motion, MotionConfig } from "framer-motion"
import { localize, localizedPath, type Locale } from "@/lib/i18n"
import { localizedProject } from "@/data/projects-es"
import { projects } from "@/data/projects"
import mandalas from "../../../../public/images/review-2026-12-14/mandalas-hostal.jpg"
import nativa from "../../../../public/images/review-2026-12-14/nativa-market.jpg"
import narrative from "../../../../public/images/opennarrative.png"
import { useContinuumExperience } from "./ContinuumExperience"
import styles from "./ProjectExperience.module.css"

const englishSelection = [
  {slug:"mandalas-hostal",image:mandalas,short:"Mandalas",inquiry:"Websites",tone:"#a0dbe8",need:"Help travelers choose between two hostels.",build:"One website with direct booking links for each property.",outcome:"Guests can explore both stays and reach their booking pages.",status:"Live website",steps:["Discover","Choose a stay","Book directly"]},
  {slug:"nativa-market",image:nativa,short:"Nativa",inquiry:"Websites",tone:"#a5dcc6",need:"Make natural products easier to browse and order.",build:"A responsive catalogue, cart and guided checkout.",outcome:"The demo lets customers browse and prepare an order.",status:"Public demo",steps:["Browse products","Add to cart","Review order"]},
  {slug:"open-narrative",image:narrative,short:"Narrative",inquiry:"AI Integration",tone:"#b2c8ff",need:"Make reviewing and refining text easier.",build:"One editor with AI-powered analysis and rewriting.",outcome:"The original product demonstrated an AI-assisted editor; its public domain is currently unavailable.",status:"Historical case study",steps:["Write","Analyze","Refine"]},
].flatMap(item=>{
  const project=projects.find(p=>p.slug===item.slug)
  return project?[{...item,project}]:[]
})
const translations = [
 {need:"Ayudar a viajeros a elegir entre dos hostales.",build:"Un sitio web con enlaces de reserva directa para cada propiedad.",outcome:"Los huéspedes pueden explorar ambos alojamientos y acceder a sus páginas de reserva.",status:"Sitio publicado",steps:["Descubrir","Elegir el alojamiento","Reservar directamente"]},
 {need:"Facilitar la búsqueda y el pedido de productos naturales.",build:"Un catálogo adaptable, carrito y proceso de compra guiado.",outcome:"La demo permite explorar productos y preparar pedidos.",status:"Demo pública",steps:["Explorar productos","Añadir al carrito","Revisar el pedido"]},
 {need:"Facilitar la revisión y mejora de textos.",build:"Un editor con análisis y reescritura mediante IA.",outcome:"El producto original demostró un editor asistido por IA; su dominio público no está disponible actualmente.",status:"Caso histórico",steps:["Escribir","Analizar","Mejorar"]},
]
const spanishSelection = englishSelection.map((item,index)=>({...item,...translations[index],project:localizedProject(item.project,"es")}))
const spring={type:"spring",stiffness:155,damping:25,mass:.9} as const

export default function ProjectExperience({locale = "en"}: {locale?: Locale}){
  const t = (en: string, es: string) => localize(locale,en,es)
  const selection = locale === "es" ? spanishSelection : englishSelection
  const [active,setActive]=useState(0)
  const {playing,chooseInquiry}=useContinuumExperience()
  const current=selection[active]
  const id=useId()
  const tabs=useRef<Array<HTMLButtonElement|null>>([])
  function key(event:KeyboardEvent<HTMLButtonElement>,index:number){
    let next=index
    if(event.key==="ArrowRight")next=(index+1)%selection.length
    else if(event.key==="ArrowLeft")next=(index+selection.length-1)%selection.length
    else if(event.key==="Home")next=0
    else if(event.key==="End")next=selection.length-1
    else return
    event.preventDefault()
    setActive(next)
    tabs.current[next]?.focus()
  }
  return <MotionConfig reducedMotion={playing?"user":"always"}>
    <div className={styles.root} data-project-experience>
      <div className={styles.index} role="tablist" aria-label={t("Explore featured projects","Explorar proyectos destacados")}>
        {selection.map(({project,short},i)=><motion.button key={project.slug} ref={node=>{tabs.current[i]=node}} id={id+"-tab-"+i} role="tab" type="button" aria-label={project.title} aria-selected={active===i} aria-controls={id+"-panel-"+i} tabIndex={active===i?0:-1} data-continuum-action="tab" className={styles.tab} onClick={()=>setActive(i)} onKeyDown={event=>key(event,i)} whileTap={playing?{scale:.965}:undefined} transition={spring}>
          {active===i&&<motion.span className={styles.indicator} layoutId={id+"-project-indicator"} transition={playing?spring:{duration:0}} aria-hidden="true"/>}
          <span className={styles.number} aria-hidden="true">0{i+1}</span><span>{short}</span>
        </motion.button>)}
      </div>
      <div className={styles.stage} data-project-stage>
        <div className={styles.ambient} aria-hidden="true"/>
        {selection.map(({project,image,need,build,outcome,status,steps,tone},i)=><article key={project.slug} id={id+"-panel-"+i} role="tabpanel" aria-labelledby={id+"-tab-"+i} hidden={active!==i} inert={active!==i} aria-hidden={active!==i} className={styles.panel} style={{"--project-accent":tone} as React.CSSProperties}>
          <div className={styles.visual} data-project-visual>
            <motion.div key={active===i?project.slug+"-active":project.slug} className={styles.screen} initial={playing&&active===i?{opacity:.6,scale:1.015}:false} animate={{opacity:1,scale:1}} transition={playing?{duration:.48,ease:[.22,1,.36,1]}:{duration:0}}>
              <Image src={image} alt={project.imageAlt} sizes="(min-width: 1024px) 58vw, 88vw" className={styles.image}/>
            </motion.div>
            <div className={styles.visualCaption}>
              <span>{status}</span>
              <span>{t("Actual project image","Imagen real del proyecto")}</span>
            </div>
            <ol className={styles.journey} aria-label={t("Example user journey","Ejemplo de recorrido de usuario")} data-project-journey>
              {steps.map((step,index)=><li key={step}><span className={styles.stepNumber} aria-hidden="true">0{index+1}</span><span>{step}</span>{index<steps.length-1&&<span className={styles.connector} aria-hidden="true"/>}</li>)}
            </ol>
          </div>
          <div className={styles.copy}>
            <motion.div key={active===i?project.slug+"-copy-active":project.slug+"-copy"} initial={playing&&active===i?{opacity:.7,y:7}:false} animate={{opacity:1,y:0}} transition={playing?{duration:.36,ease:[.22,1,.36,1]}:{duration:0}}>
              <p className={styles.category}>{project.category}</p>
              <h3>{project.title}</h3>
              <dl className={styles.story} data-project-story>
                {[[t("The need","La necesidad"),need],[t("What I built","Lo que construí"),build],[t("What it enables","Lo que permite"),outcome]].map(([label,value])=><div key={label}><dt>{label}</dt><dd>{value}</dd></div>)}
              </dl>
              <div className={styles.actions}>
                <Link href={localizedPath(locale,"/projects/"+project.slug)} data-continuum-action="secondary" className={styles.action}>{t("View project","Ver proyecto")} <ArrowUpRight size={17} aria-hidden="true" data-continuum-icon/></Link>
                {project.demo&&<Link href={project.demo} target="_blank" rel="noopener noreferrer" data-continuum-action="quiet" className={styles.liveLink}>{project.slug==="nativa-market"?t("Explore demo","Explorar demo"):t("Visit website","Visitar sitio")} <ArrowUpRight size={15} aria-hidden="true"/></Link>}
              </div>
            </motion.div>
          </div>
        </article>)}
      </div>
      <div className={styles.nextStep}>
        <div className={styles.nextCopy}><p>{t("Have something similar in mind?","¿Tienes algo similar en mente?")}</p><span>{t("Use this project as a starting point for your own idea.","Usa este proyecto como punto de partida para tu idea.")}</span></div>
        <div className={styles.nextActions}>
          <Link href="#contact" data-continuum-action="secondary" className={styles.nextLink} onClick={event=>{if(!event.metaKey&&!event.ctrlKey&&!event.shiftKey&&!event.altKey)chooseInquiry(current.inquiry,current.project.title)}}>{t("Discuss a similar project","Hablemos de un proyecto similar")} <ArrowUpRight size={17} aria-hidden="true" data-continuum-icon/></Link>
          <Link href={localizedPath(locale,"/projects")} data-continuum-action="primary" className={styles.archiveLink}>{t("View all projects","Ver todos los proyectos")} <span className={styles.archiveCount}>{projects.length}</span><ArrowUpRight size={18} aria-hidden="true" data-continuum-icon/></Link>
        </div>
      </div>
    </div>
  </MotionConfig>
}
