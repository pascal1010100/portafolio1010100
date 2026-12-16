"use client"
import { localize, type Locale } from "@/lib/i18n"


import { useState } from "react"
import { motion, useReducedMotion } from "framer-motion"
import { CaseScene } from "./CaseScene"
import { Compass, Hotel, CalendarDays, Globe, Map, Route, BookOpen, MessageCircle, ShoppingBag, MapPin, Search, ShoppingCart, FileText, ScanText, Sparkles, Users, Mail, Gem, Layers, PencilRuler } from "lucide-react"
import type { JourneyStep } from "./projectStories"
import styles from "./CaseJourney.module.css"

const symbols={compass:Compass,hotel:Hotel,calendar:CalendarDays,globe:Globe,map:Map,route:Route,book:BookOpen,message:MessageCircle,bag:ShoppingBag,pin:MapPin,search:Search,cart:ShoppingCart,file:FileText,scan:ScanText,spark:Sparkles,users:Users,mail:Mail,gem:Gem,layers:Layers,pencil:PencilRuler}
export function CaseJourney({steps,slug,historic=false,locale="en"}:{steps:readonly JourneyStep[];slug:string;historic?:boolean;locale?:Locale}){
  const t = (en: string, es: string) => localize(locale, en, es)
 const [active,setActive]=useState(0)
 const reduced=!!useReducedMotion()
 return <section className={styles.journey} aria-labelledby="case-journey-title" data-case-journey data-journey-pilot={slug==="simbiosis"?"true":undefined}>
   <div className={styles.header}><h2 id="case-journey-title">{historic?t("The original experience","La experiencia original"):t("How it works","Cómo funciona")}</h2><p>{slug==="simbiosis"?t("Explore the three steps","Explora los tres pasos"):t("Choose a step to explore","Elige un paso para explorarlo")}</p></div>
   <ol className={styles.steps}>
     {steps.map(([icon,title],i)=>{
       const Symbol=symbols[icon as keyof typeof symbols]??Compass
       return <li key={title} className={styles.step} data-journey-step>
         <button type="button" aria-pressed={active===i} onClick={()=>setActive(i)} className={styles.stepButton}>
           <motion.span className={styles.symbol} aria-hidden="true" animate={{scale:active===i?1:0.92}} transition={{duration:reduced?0:.25}}><Symbol size={25} strokeWidth={1.5}/></motion.span>
           <span className={styles.stepTitle}><span className={styles.index}>0{i+1}</span>{title}</span>
         </button>
       </li>
     })}
   </ol>
   <CaseScene locale={locale} slug={slug} active={active} reduced={reduced}/>
   <p className={styles.selectedDescription} aria-live="polite">{steps[active][2]}</p>
 </section>
}
