"use client"

import { useId, useRef } from "react"
import type { KeyboardEvent } from "react"
import Link from "next/link"
import Image from "next/image"
import { ArrowUpRight } from "lucide-react"
import { motion, MotionConfig } from "framer-motion"
import { projects } from "@/data/projects"
import mandalas from "../../../../public/images/review-2026-12-14/mandalas-hostal.jpg"
import nativa from "../../../../public/images/review-2026-12-14/nativa-market.jpg"
import narrative from "../../../../public/images/opennarrative.png"
import laundry from "../../../../public/images/review-2026-12-14/not-your-money-laundry.jpg"
import simbiosis from "../../../../public/images/review-2026-12-14/simbiosis-hero.jpg"
import { useContinuumExperience, serviceProject } from "./ContinuumExperience"
import { serviceThemes } from "./serviceThemes"
import styles from "./ProjectExperience.module.css"

const selection = [
  {slug:"mandalas-hostal",image:mandalas,short:"Mandalas",inquiry:"Websites",tone:"#a0dbe8",need:"Help travelers choose between two hostels.",build:"One website with direct booking links for each property.",outcome:"Guests can explore both stays and reach their booking pages.",status:"Live website",steps:["Discover","Choose a stay","Book directly"]},
  {slug:"nativa-market",image:nativa,short:"Nativa",inquiry:"Websites",tone:"#a5dcc6",need:"Make natural products easier to browse and order.",build:"A responsive catalogue, cart and guided checkout.",outcome:"The demo lets customers browse and prepare an order.",status:"Archived store demo",steps:["Browse products","Add to cart","Review order"]},
  {slug:"open-narrative",image:narrative,short:"Narrative",inquiry:"AI Integration",tone:"#b2c8ff",need:"Make reviewing and refining text easier.",build:"One editor with AI-powered analysis and rewriting.",outcome:"The original product demonstrated an AI-assisted editor; its public domain is currently unavailable.",status:"Historical case study",steps:["Write","Analyze","Refine"]},
  {slug:"not-your-money-laundry",image:laundry,short:"Laundry",inquiry:"Automation",tone:"#a5dcc6",need:"Make laundry pickup requests easier to coordinate.",build:"A guided request prepares pickup and service details for WhatsApp.",outcome:"The public site explains pickup, bag tracking and weight-based pricing. Request submission has not been re-tested.",status:"Public website",steps:["Choose service","Arrange pickup","Review request"]},
  {slug:"simbiosis",image:simbiosis,short:"Simbiosis",inquiry:"Websites",tone:"#b5d8c5",need:"Explain business consulting and technology as one offer.",build:"An organic visual experience with interactive service exploration.",outcome:"Visitors can explore business needs and complementary solutions.",status:"Independent initiative",steps:["Identify a need","Explore solutions","Get in touch"]},
].flatMap(item=>{
  const project=projects.find(p=>p.slug===item.slug)
  return project?[{...item,project}]:[]
})
const spring={type:"spring",stiffness:155,damping:25,mass:.9} as const

export default function ProjectExperience(){
  const {playing,chooseInquiry,activeService,activeProject,setActiveProject}=useContinuumExperience()
  const active=Math.max(0,selection.findIndex(item=>item.slug===activeProject))
  const current=selection[active]
  const setActive=(index:number)=>setActiveProject(selection[index].slug)
  const suggested=activeProject===serviceProject(activeService)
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
    <div className={styles.root} data-project-experience data-active-project={current.slug}>
      <p className={styles.contextLine} aria-live="polite">{suggested?`Related to ${serviceThemes[activeService].tab.toLowerCase()}`:"Exploring another project"}</p>
      <div className={styles.index} role="tablist" aria-label="Explore featured projects">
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
              <span>Actual project image</span>
            </div>
            <ol className={styles.journey} aria-label="Example user journey" data-project-journey>
              {steps.map((step,index)=><li key={step}><span className={styles.stepNumber} aria-hidden="true">0{index+1}</span><span>{step}</span>{index<steps.length-1&&<span className={styles.connector} aria-hidden="true"/>}</li>)}
            </ol>
          </div>
          <div className={styles.copy}>
            <motion.div key={active===i?project.slug+"-copy-active":project.slug+"-copy"} initial={playing&&active===i?{opacity:.7,y:7}:false} animate={{opacity:1,y:0}} transition={playing?{duration:.36,ease:[.22,1,.36,1]}:{duration:0}}>
              <p className={styles.category}>{project.category}</p>
              <h3>{project.title}</h3>
              <dl className={styles.story} data-project-story>
                {[["The need",need],["What I built",build],["What it enables",outcome]].map(([label,value])=><div key={label}><dt>{label}</dt><dd>{value}</dd></div>)}
              </dl>
              <div className={styles.actions}>
                <Link href={"/projects/"+project.slug} data-continuum-action="secondary" className={styles.action}>View project <ArrowUpRight size={17} aria-hidden="true" data-continuum-icon/></Link>
                {project.demo&&<Link href={project.demo} target="_blank" rel="noopener noreferrer" data-continuum-action="quiet" className={styles.liveLink}>{status==="Archived store demo"?"Explore demo":"Visit website"} <ArrowUpRight size={15} aria-hidden="true"/></Link>}
              </div>
            </motion.div>
          </div>
        </article>)}
      </div>
      <div className={styles.nextStep}>
        <div className={styles.nextCopy}><p>Have something similar in mind?</p><span>Use this project as a starting point for your own idea.</span></div>
        <div className={styles.nextActions}>
          <Link href="#contact" data-continuum-action="secondary" className={styles.nextLink} onClick={event=>{if(!event.metaKey&&!event.ctrlKey&&!event.shiftKey&&!event.altKey)chooseInquiry(current.inquiry,current.project.title)}}>Discuss a similar project <ArrowUpRight size={17} aria-hidden="true" data-continuum-icon/></Link>
          <Link href="/projects" data-continuum-action="primary" className={styles.archiveLink}>View all projects <span className={styles.archiveCount}>{projects.length}</span><ArrowUpRight size={18} aria-hidden="true" data-continuum-icon/></Link>
        </div>
      </div>
    </div>
  </MotionConfig>
}
