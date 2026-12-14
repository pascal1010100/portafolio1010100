"use client"

import { useId, useRef, useState } from "react"
import type { KeyboardEvent } from "react"
import Link from "next/link"
import Image from "next/image"
import { ArrowUpRight } from "lucide-react"
import { motion, MotionConfig } from "framer-motion"
import { projects } from "@/data/projects"
import mandalas from "../../../../public/images/mandalas.png"
import nativa from "../../../../public/images/nativa-market.png"
import narrative from "../../../../public/images/opennarrative.png"
import { useContinuumExperience } from "./ContinuumExperience"
import styles from "./ProjectExperience.module.css"

const selection = [
  {slug:"mandalas-hostal",image:mandalas,short:"Mandalas"},
  {slug:"nativa-market",image:nativa,short:"Nativa"},
  {slug:"open-narrative",image:narrative,short:"Narrative"},
].flatMap(item=>{
  const project=projects.find(p=>p.slug===item.slug)
  return project?[{...item,project}]:[]
})
const spring={type:"spring",stiffness:155,damping:25,mass:.9} as const

export default function ProjectExperience(){
  const [active,setActive]=useState(0)
  const {playing}=useContinuumExperience()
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
      <div className={styles.index} role="tablist" aria-label="Explore featured projects">
        {selection.map(({project,short},i)=><motion.button key={project.slug} ref={node=>{tabs.current[i]=node}} id={id+"-tab-"+i} role="tab" type="button" aria-label={project.title} aria-selected={active===i} aria-controls={id+"-panel-"+i} tabIndex={active===i?0:-1} data-continuum-action="tab" className={styles.tab} onClick={()=>setActive(i)} onKeyDown={event=>key(event,i)} whileTap={playing?{scale:.965}:undefined} transition={spring}>
          {active===i&&<motion.span className={styles.indicator} layoutId={id+"-project-indicator"} transition={playing?spring:{duration:0}} aria-hidden="true"/>}
          <span className={styles.number} aria-hidden="true">0{i+1}</span><span>{short}</span>
        </motion.button>)}
      </div>
      <div className={styles.stage} data-project-stage>
        <div className={styles.ambient} aria-hidden="true"/>
        {selection.map(({project,image},i)=><article key={project.slug} id={id+"-panel-"+i} role="tabpanel" aria-labelledby={id+"-tab-"+i} hidden={active!==i} inert={active!==i} aria-hidden={active!==i} className={styles.panel}>
          <div className={styles.visual} data-project-visual>
            <motion.div key={active===i?project.slug+"-active":project.slug} className={styles.screen} initial={playing&&active===i?{opacity:.6,scale:1.015}:false} animate={{opacity:1,scale:1}} transition={playing?{duration:.48,ease:[.22,1,.36,1]}:{duration:0}}>
              <Image src={image} alt={project.imageAlt} sizes="(min-width: 1024px) 58vw, 88vw" className={styles.image}/>
            </motion.div>
          </div>
          <div className={styles.copy}>
            <motion.div key={active===i?project.slug+"-copy-active":project.slug+"-copy"} initial={playing&&active===i?{opacity:.7,y:7}:false} animate={{opacity:1,y:0}} transition={playing?{duration:.36,ease:[.22,1,.36,1]}:{duration:0}}>
              <p className={styles.category}>{project.category}</p>
              <h3>{project.title}</h3>
              <p className={styles.description}>{project.description}</p>
              <Link href={"/projects/"+project.slug} data-continuum-action="secondary" className={styles.action}>View project <ArrowUpRight size={17} aria-hidden="true" data-continuum-icon/></Link>
            </motion.div>
          </div>
        </article>)}
      </div>
    </div>
  </MotionConfig>
}
