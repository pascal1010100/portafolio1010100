"use client"

import { useRef } from "react"
import { motion, useInView, useReducedMotion } from "framer-motion"
import { Compass, Hotel, CalendarDays, Globe, Map, Route, BookOpen, MessageCircle, ShoppingBag, MapPin, Search, ShoppingCart, FileText, ScanText, Sparkles, Users, Mail, Gem, Layers, PencilRuler } from "lucide-react"
import type { JourneyStep } from "./projectStories"
import styles from "./CaseJourney.module.css"

const symbols={compass:Compass,hotel:Hotel,calendar:CalendarDays,globe:Globe,map:Map,route:Route,book:BookOpen,message:MessageCircle,bag:ShoppingBag,pin:MapPin,search:Search,cart:ShoppingCart,file:FileText,scan:ScanText,spark:Sparkles,users:Users,mail:Mail,gem:Gem,layers:Layers,pencil:PencilRuler}
export function CaseJourney({steps,historic=false}:{steps:readonly JourneyStep[];historic?:boolean}){
 const ref=useRef<HTMLElement>(null)
 const inView=useInView(ref,{once:true,amount:.25})
 const reduced=useReducedMotion()
 const active=!!reduced||inView
 return <section ref={ref} className={styles.journey} aria-labelledby="case-journey-title" data-case-journey>
   <div className={styles.header}><h2 id="case-journey-title">{historic?"The original experience":"How it works"}</h2><p>{historic?"Illustrated product flow":"The experience in three steps"}</p></div>
   <div className={styles.flow}><span className={styles.track} aria-hidden="true"><motion.span className={styles.fill} initial={false} animate={{scale:active?1:0}} transition={{duration:reduced?0:.85,ease:[.22,1,.36,1]}}/></span><ol className={styles.steps}>
     {steps.map(([icon,title,description],i)=>{
       const Symbol=symbols[icon as keyof typeof symbols]??Compass
       return <li key={title} className={styles.step} data-journey-step>
         <motion.span className={styles.symbol} aria-hidden="true" initial={false} animate={{opacity:active?1:.7,scale:active?1:.94}} transition={{duration:reduced?0:.42,delay:reduced?0:i*.12}}><Symbol size={25} strokeWidth={1.5}/></motion.span>
         <div><p className={styles.index}>0{i+1}</p><h3>{title}</h3><p>{description}</p></div>
       </li>
     })}
   </ol></div>
 </section>
}
