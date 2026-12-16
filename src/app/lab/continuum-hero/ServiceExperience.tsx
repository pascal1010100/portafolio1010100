"use client"

import { useEffect, useId, useRef } from "react"
import type { KeyboardEvent, PointerEvent } from "react"
import Link from "next/link"
import { ArrowUpRight } from "lucide-react"
import { motion, MotionConfig, useMotionValue, useSpring, useTransform } from "framer-motion"
import SemanticServiceScene from "./SemanticServiceScene"
import styles from "./ServiceExperience.module.css"
import { useContinuumExperience } from "./ContinuumExperience"
import { localize, localizedPath, serviceLabel, type Locale } from "@/lib/i18n"
import { serviceThemes } from "./serviceThemes"

const englishServices = [
  { ...serviceThemes[0], title: "Reach more customers", service: "Websites and online stores", description: "Help people find you, book a service or buy online.", cases: [["Mandalas Hostal: Direct online bookings", "mandalas-hostal"], ["GuateRaw Travel: Website with booking options", "guateraw-travel"]] },
  { ...serviceThemes[1], title: "Bring your idea to life", service: "Custom web applications", description: "Create a tool that fits the way your business and customers work.", cases: [["Nativa Market: Online store demo", "nativa-market"], ["Open Narrative: AI writing tool", "open-narrative"]] },
  { ...serviceThemes[2], title: "Simplify your business", service: "Business tools and automation", description: "Connect your information and reduce repetitive work.", cases: [["Not Your Money Laundry: Pickup requests via WhatsApp", "not-your-money-laundry"], ["Mandalas Hostal: Connected reservation and room information", "mandalas-hostal"]] },
  { ...serviceThemes[3], title: "Bring intelligence to your business", service: "AI assistants and integrations", description: "Integrate AI with your business information to answer customer questions and help your team work.", cases: [["Open Narrative: AI-powered writing assistant", "open-narrative"]] },
] as const

const spanishServices = [
  {title:"Llega a más clientes",service:"Sitios web y tiendas en línea",description:"Ayuda a las personas a encontrarte, reservar un servicio o comprar en línea.",cases:[["Mandalas Hostal: reservas directas en línea","mandalas-hostal"],["GuateRaw Travel: sitio web con opciones de reserva","guateraw-travel"]]},
  {title:"Haz realidad tu idea",service:"Aplicaciones web a medida",description:"Crea una herramienta que se adapte a tu negocio y a tus clientes.",cases:[["Nativa Market: demostración de tienda en línea","nativa-market"],["Open Narrative: herramienta de escritura con IA","open-narrative"]]},
  {title:"Simplifica tu negocio",service:"Herramientas y automatización",description:"Conecta tu información y reduce el trabajo repetitivo.",cases:[["Not Your Money Laundry: solicitudes por WhatsApp","not-your-money-laundry"],["Mandalas Hostal: información conectada de reservas y habitaciones","mandalas-hostal"]]},
  {title:"Integra inteligencia en tu negocio",service:"Asistentes e integraciones de IA",description:"Integra IA con la información de tu negocio para responder preguntas y ayudar a tu equipo.",cases:[["Open Narrative: asistente de escritura con IA","open-narrative"]]},
] as const
const spanishServiceCards = englishServices.map((service,index)=>({...service,...spanishServices[index]}))
const spring = { type:"spring", stiffness:155,damping:25,mass:.9 } as const
const sceneSpring = { stiffness:205,damping:29,mass:.85,restDelta:.002,restSpeed:.02 }

export default function ServiceExperience({locale = "en"}: {locale?: Locale}) {
  const t = (en: string, es: string) => localize(locale,en,es)
  const services = locale === "es" ? spanishServiceCards : englishServices
  const id=useId()
  const tabs = useRef<Array<HTMLButtonElement | null>>([])
  const {playing,chooseInquiry,activeService:active,setActiveService} = useContinuumExperience()
  const reduced = !playing
  const target = useMotionValue(active)
  const targetX = useMotionValue(0)
  const targetY = useMotionValue(0)
  const scene = useSpring(target, sceneSpring)
  const x = useSpring(targetX, {stiffness:120,damping:24,mass:.85})
  const y = useSpring(targetY, {stiffness:120,damping:24,mass:.85})
  const rotateX=useTransform(y,[-1,1],[6,-6])
  const rotateY=useTransform(x,[-1,1],[-9,9])
  const color = useTransform(scene,services.map((_,index)=>index),services.map<string>(s=>s.color),{clamp:true})
  const wash = useTransform(scene,services.map((_,index)=>index),services.map<string>(s=>s.wash),{clamp:true})
  useEffect(()=>{target.set(active);if(reduced)scene.jump(active)},[active,target,scene,reduced])
  useEffect(()=>{if(reduced){scene.jump(active);targetX.set(0);targetY.set(0);x.jump(0);y.jump(0)}},[reduced,active,scene,targetX,targetY,x,y])
  const current = services[active]
  function select(index:number) {
    setActiveService(index)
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
      <div role="tablist" aria-label={t("Explore services","Explorar servicios")} className={styles.tabs}>
        {services.map((service,index)=><motion.button key={service.tab} ref={node=>{tabs.current[index]=node}} id={id+"-tab-"+index} type="button" data-continuum-action="tab" role="tab" aria-selected={active===index} aria-controls={id+"-panel-"+index} tabIndex={active===index?0:-1} className={styles.tab} onKeyDown={event=>keys(event,index)} onClick={()=>select(index)} whileTap={reduced?undefined:{scale:.965}} transition={spring}>
          {active===index&&<motion.span aria-hidden="true" className={styles.indicator} style={{borderColor:color,backgroundColor:wash}} layoutId={id+"-indicator"} transition={reduced?{duration:0}:spring}/>}
          <span aria-hidden="true" className={styles.number}>0{index+1}</span><span>{serviceLabel(locale,service.tab)}</span>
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
              <ul aria-label={service.service+t(" relevant case studies"," casos relevantes")} className={styles.cases}>
                {service.cases.map(([label,slug])=><li key={slug}><Link data-continuum-action="quiet" href={localizedPath(locale,"/projects/"+slug)}><span>{label}</span><ArrowUpRight size={16} aria-hidden="true" data-continuum-icon/></Link></li>)}
              </ul>
              <Link href="#contact" onClick={event=>{if(!event.metaKey&&!event.ctrlKey&&!event.shiftKey&&!event.altKey)chooseInquiry(service.tab)}} data-continuum-action="secondary" className={styles.serviceContact}>{(locale === "es" ? ["Hablemos de tu sitio web","Hablemos de tu aplicación","Hablemos de tu automatización","Hablemos de tu integración de IA"] : ["Discuss your website","Discuss your application","Discuss your automation","Discuss your AI integration"])[index]} <ArrowUpRight size={16} aria-hidden="true" data-continuum-icon/></Link>
            </motion.div>
          </article>)}
        </div>
        <div className={styles.visual} data-service-visual onPointerMove={point} onPointerDown={point} onPointerLeave={resetPointer} onPointerUp={resetPointer} onPointerCancel={resetPointer} aria-hidden="true">
          <motion.div className={styles.spatialStage} data-service-tilt style={{transformPerspective:850,rotateX,rotateY}}>
            <SemanticServiceScene active={active} playing={playing} color={color} x={x} y={y} />
          </motion.div>
        </div>
      </div>
    </div>
  </MotionConfig>
}
