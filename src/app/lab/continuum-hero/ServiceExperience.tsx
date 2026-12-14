"use client"

import { useEffect, useId, useRef, useState } from "react"
import type { KeyboardEvent, PointerEvent } from "react"
import Link from "next/link"
import { ArrowUpRight } from "lucide-react"
import { motion, MotionConfig, useMotionValue, useSpring, useTransform } from "framer-motion"
import type { MotionValue } from "framer-motion"
import styles from "./ServiceExperience.module.css"
import { useContinuumExperience } from "./ContinuumExperience"

const services = [
  { tab: "Websites", title: "Reach more customers", service: "Websites and online stores", description: "Help people find you, book a service or buy online.", color: "#a0dbe8", wash: "#274653", cases: [["Mandalas Hostal: Direct online bookings", "mandalas-hostal"], ["GuateRaw Travel: Website with booking options", "guateraw-travel"]] },
  { tab: "Applications", title: "Bring your idea to life", service: "Custom web applications", description: "Turn your idea into an application people can use.", color: "#c7b9ee", wash: "#413451", cases: [["Nativa Market: Online store demo", "nativa-market"], ["Open Narrative: AI writing tool", "open-narrative"]] },
  { tab: "Automation", title: "Simplify your business", service: "Business tools and automation", description: "Connect your information and reduce repetitive work.", color: "#a5dcc6", wash: "#294a43", cases: [["Not Your Money Laundry: Pickup requests via WhatsApp", "not-your-money-laundry"], ["Mandalas Hostal: Connected reservation and room information", "mandalas-hostal"]] },
] as const

// A continuous family of projected 3D contours; all states share the same topology.
// This is a lightweight SVG projection, not a second WebGL renderer.
const spring = { stiffness: 155, damping: 25, mass: .9 }
const sceneSpring = { stiffness: 205, damping: 29, mass: .85, restDelta: .002, restSpeed: .02 }
const rings = Array.from({length: 17}, (_, i) => i)
const samples = Array.from({length: 49}, (_, j) => {
  const t = j / 48 * Math.PI * 2
  return { sin2: Math.sin(2*t), cos2: Math.cos(2*t), sin3: Math.sin(3*t), cos3: Math.cos(3*t), sin4: Math.sin(4*t), cos4: Math.cos(4*t), sin: Math.sin(t), cos: Math.cos(t) }
})
const latitudes = rings.map(ring => {
  const latitude = (ring / (rings.length - 1) - .5) * Math.PI * .94
  return { latitude, sin: Math.sin(latitude), cos: Math.cos(latitude), sin2: Math.sin(2*latitude), sin3: Math.sin(3*latitude), cos3: Math.cos(3*latitude) }
})
function contour(ring: number, scene: number, px: number, py: number) {
  const s = Math.max(0, Math.min(2, scene))
  const l = latitudes[ring]
  const bend = .55 * Math.min(s, 1)
  const twist = Math.max(0, s - 1)
  const ax = .38 + .22 * s + py * .22
  const ay = -.46 + px * .30 + .24 * s
  const sinX=Math.sin(ax),cosX=Math.cos(ax),sinY=Math.sin(ay),cosY=Math.cos(ay)
  const phase=2*l.latitude+s
  const sinPhase=Math.sin(phase),cosPhase=Math.cos(phase)
  const turn=twist*l.latitude*1.7
  const sinTurn=Math.sin(turn),cosTurn=Math.cos(turn)
  const points: string[] = []
  const front: string[] = []
  let previous: {x:number;y:number;depth:number}|undefined
  const pair=(x:number,y:number)=>x.toFixed(1)+" "+y.toFixed(1)
  for (const p of samples) {
    const wave = 1 + .10*(p.cos3*cosPhase-p.sin3*sinPhase) + bend*.27*(p.cos4*l.cos-p.sin4*l.sin) + twist*.18*(p.sin2*l.cos3+p.cos2*l.sin3)
    const rad = 110*l.cos*wave
    const x = rad*(p.cos*cosTurn-p.sin*sinTurn)+18*twist*l.sin2
    const y = 110*l.sin*(1-.18*bend)+13*bend*p.sin2
    const z = rad*(p.sin*cosTurn+p.cos*sinTurn)*(.92+.15*s)
    const rx = x*cosY+z*sinY
    const rz = -x*sinY+z*cosY
    const ry = y*cosX-rz*sinX
    const depth = y*sinX+rz*cosX
    const scale = 360/(360-depth)
    const sx=180+rx*scale,sy=180+ry*scale
    points.push((points.length ? "L" : "M")+pair(sx,sy))
    // Approximate front-facing contours by camera-space depth, interpolating
    // the crossing to avoid a bright segment suddenly appearing.
    if(previous){
      if(previous.depth>=0 && depth>=0){
        front.push("L"+pair(sx,sy))
      }else if(previous.depth<0 && depth>=0){
        const u=previous.depth/(previous.depth-depth)
        front.push("M"+pair(previous.x+(sx-previous.x)*u,previous.y+(sy-previous.y)*u),"L"+pair(sx,sy))
      }else if(previous.depth>=0 && depth<0){
        const u=previous.depth/(previous.depth-depth)
        front.push("L"+pair(previous.x+(sx-previous.x)*u,previous.y+(sy-previous.y)*u))
      }
    }else if(depth>=0){front.push("M"+pair(sx,sy))}
    previous={x:sx,y:sy,depth}
  }
  return {full:points.join(" ")+" Z",front:front.join(" ")}
}
function Ring({ index, scene, x, y, material }: { index: number; scene: MotionValue<number>; x: MotionValue<number>; y: MotionValue<number>; material: string }) {
  const paths = useTransform([scene,x,y], values => contour(index, values[0] as number, values[1] as number, values[2] as number))
  const d=useTransform(paths,value=>value.full)
  const face=useTransform(paths,value=>value.front)
  return <>
    <motion.path data-service-contour d={d} stroke="currentColor" strokeOpacity={.24} fill={material} fillOpacity={.027} strokeWidth={.65}/>
    <motion.path data-service-front d={face} stroke={material} fill="none" strokeLinecap="round" strokeLinejoin="round" strokeWidth={index%4===0?1.8:1.1} opacity={.78}/>
  </>
}

export default function ServiceExperience() {
  const id=useId()
  const [active, setActive] = useState(0)
  const tabs = useRef<Array<HTMLButtonElement | null>>([])
  const {playing} = useContinuumExperience()
  const reduced = !playing
  const target = useMotionValue(0)
  const targetX = useMotionValue(0)
  const targetY = useMotionValue(0)
  const scene = useSpring(target, sceneSpring)
  const x = useSpring(targetX, {stiffness:120,damping:24,mass:.85})
  const y = useSpring(targetY, {stiffness:120,damping:24,mass:.85})
  const color = useTransform(scene,[0,1,2],services.map<string>(s=>s.color),{clamp:true})
  const wash = useTransform(scene,[0,1,2],services.map<string>(s=>s.wash),{clamp:true})
  useEffect(()=>{if(reduced){scene.jump(active);targetX.set(0);targetY.set(0);x.jump(0);y.jump(0)}},[reduced,active,scene,targetX,targetY,x,y])
  const current = services[active]
  function select(index:number) {
    setActive(index)
    target.set(index)
    if(reduced) scene.jump(index)
  }
  function resetPointer(){targetX.set(0);targetY.set(0);if(reduced){x.jump(0);y.jump(0)}}
  function point(event:PointerEvent<HTMLDivElement>) {
    if(reduced || (event.pointerType!=="mouse" && event.buttons===0))return
    const rect=event.currentTarget.getBoundingClientRect()
    if(!rect.width||!rect.height)return
    targetX.set(Math.max(-1,Math.min(1,2*(event.clientX-rect.left)/rect.width-1)))
    targetY.set(Math.max(-1,Math.min(1,2*(event.clientY-rect.top)/rect.height-1)))
  }
  function keys(event:KeyboardEvent<HTMLButtonElement>, index:number) {
    let next=index
    if(event.key==="ArrowRight")next=(index+1)%services.length
    else if(event.key==="ArrowLeft")next=(index+services.length-1)%services.length
    else if(event.key==="Home")next=0
    else if(event.key==="End")next=services.length-1
    else return
    event.preventDefault()
    select(next)
    tabs.current[next]?.focus()
  }
  return <MotionConfig reducedMotion={reduced?"always":"user"}>
    <div id="services" className={styles.root} data-active-service={current.tab.toLowerCase()}>
      <div role="tablist" aria-label="Explore services" className={styles.tabs}>
        {services.map((service,index)=><motion.button key={service.tab} ref={node=>{tabs.current[index]=node}} id={id+"-tab-"+index} type="button" data-continuum-action="tab" role="tab" aria-selected={active===index} aria-controls={id+"-panel-"+index} tabIndex={active===index?0:-1} className={styles.tab} onKeyDown={event=>keys(event,index)} onClick={()=>select(index)} whileTap={reduced?undefined:{scale:.965}} transition={spring}>
          {active===index&&<motion.span aria-hidden="true" className={styles.indicator} style={{borderColor:color,backgroundColor:wash}} layoutId={id+"-indicator"} transition={reduced?{duration:0}:spring}/>}
          <span aria-hidden="true" className={styles.number}>0{index+1}</span><span>{service.tab}</span>
        </motion.button>)}
      </div>
      <div className={styles.stage}>
        <motion.div className={styles.light} style={{backgroundColor:wash}} aria-hidden="true"/>
        <div className={styles.copy}>
          {services.map((service,index)=><article key={service.tab} id={id+"-panel-"+index} role="tabpanel" aria-labelledby={id+"-tab-"+index} hidden={active!==index} aria-hidden={active!==index} inert={active!==index} className={styles.panel}>
            <motion.div key={active===index?service.tab+"-active":service.tab} initial={reduced?false:{opacity:.65,y:6}} animate={{opacity:1,y:0}} transition={reduced?{duration:0}:{duration:.36,ease:[.22,1,.36,1]}}>
              <h3>{service.title}<span aria-hidden="true">.</span></h3>
              <h4>{service.service}</h4>
              <p>{service.description}</p>
              <ul aria-label={service.service+" relevant case studies"} className={styles.cases}>
                {service.cases.map(([label,slug])=><li key={slug}><Link data-continuum-action="quiet" href={"/projects/"+slug}><span>{label}</span><ArrowUpRight size={16} aria-hidden="true" data-continuum-icon/></Link></li>)}
              </ul>
            </motion.div>
          </article>)}
        </div>
        <div className={styles.visual} data-service-visual onPointerMove={point} onPointerDown={point} onPointerLeave={resetPointer} onPointerUp={resetPointer} onPointerCancel={resetPointer} aria-hidden="true">
          <motion.svg viewBox="0 0 360 360" className={styles.geometry} style={{color}} data-service-geometry>
            <defs>
              <radialGradient id={id+"-halo"} cx="50%" cy="50%" r="50%"><stop stopColor="currentColor" stopOpacity=".13"/><stop offset=".6" stopColor="currentColor" stopOpacity=".045"/><stop offset="1" stopColor="currentColor" stopOpacity="0"/></radialGradient>
              <radialGradient id={id+"-reflection"}><stop stopColor="currentColor" stopOpacity=".22"/><stop offset="1" stopColor="currentColor" stopOpacity="0"/></radialGradient>
              <linearGradient id={id+"-material"} gradientUnits="userSpaceOnUse" x1="76" y1="46" x2="266" y2="310">
                <stop stopColor="#f0f9fc" stopOpacity=".95"/>
                <stop offset=".28" stopColor="currentColor" stopOpacity="1"/>
                <stop offset=".62" stopColor="currentColor" stopOpacity=".8"/>
                <stop offset="1" stopColor="currentColor" stopOpacity=".32"/>
              </linearGradient>
            </defs>
            <circle cx="180" cy="180" r="158" fill={"url(#"+id+"-halo)"}/>
            <ellipse cx="180" cy="319" rx="94" ry="13" fill={"url(#"+id+"-reflection)"}/>
            {rings.map(index=><Ring key={index} index={index} scene={scene} x={x} y={y} material={"url(#"+id+"-material)"}/>)}
          </motion.svg>
          <motion.span style={{color}} className={styles.visualIndex}>0{active+1} / 03</motion.span>
        </div>
      </div>
    </div>
  </MotionConfig>
}
