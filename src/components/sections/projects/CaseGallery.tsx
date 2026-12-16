"use client"
import { localize, type Locale } from "@/lib/i18n"

import { useState, useSyncExternalStore } from "react"
import Image from "next/image"
import { motion, AnimatePresence, useReducedMotion } from "framer-motion"
import type { ProjectView } from "./projectViews"
import styles from "./CaseGallery.module.css"

const deviceQuery="(max-width:600px)"
function subscribeDevice(notify:()=>void){const query=window.matchMedia(deviceQuery);query.addEventListener("change",notify);return()=>query.removeEventListener("change",notify)}
function getSmallScreen(){return window.matchMedia(deviceQuery).matches}
function getServerScreen(){return false}

export function CaseGallery({slug,index,total,views,locale="en"}:{slug:string;index:number;total:number;views:ProjectView[];locale?:Locale}){
  const t = (en: string, es: string) => localize(locale, en, es)
 const [selected,setSelected]=useState(0)
 const [deviceChoice,setDevice]=useState<"desktop"|"mobile"|null>(null)
 const smallScreen=useSyncExternalStore(subscribeDevice,getSmallScreen,getServerScreen)
 const device=deviceChoice??(slug==="simbiosis"&&smallScreen?"mobile":"desktop")
 const reduced=!!useReducedMotion()
 const view=views[selected]??views[0]
 const mobile=device==="mobile"&&!!view.mobile
 const source=mobile?view.mobile!:view
 return <figure className={styles.gallery} data-case-gallery data-gallery-pilot={slug==="simbiosis"?"true":undefined}>
   <div className={styles.stage} data-case-cover data-project-cover={slug} data-view={selected} data-device={mobile?"mobile":"desktop"}>
     <AnimatePresence initial={false} mode="wait">
       <motion.div key={source.src} data-view-layer={mobile?"mobile":"desktop"} className={styles.layer} initial={reduced?false:{opacity:0,y:4}} animate={{opacity:1,y:0}} exit={{opacity:0}} transition={{duration:reduced?0:.16}}>
         <div className={mobile?styles.phone:styles.desktop}>
           <Image src={source.src} alt={source.alt} fill sizes={mobile?"(max-width:600px) 70vw, 290px":"(min-width:1024px) 60vw, 88vw"} priority={selected===0} className={styles.image}/>
         </div>
       </motion.div>
     </AnimatePresence>
   </div>
   <figcaption className={styles.caption}><span>{slug==="open-narrative"?t("Historical project image","Imagen histórica del proyecto"):mobile?t("Actual mobile screenshot","Captura real en móvil"):t("Actual project screenshot","Captura real del proyecto")}</span><span>{String(index).padStart(2,"0")} / {String(total).padStart(2,"0")}</span></figcaption>
   {(views.length>1||view.mobile)&&<div className={styles.controls}>
     {views.length>1&&<div role="group" aria-label={t("Project views", "Vistas del proyecto")} className={styles.views}>{views.map((item,i)=><button key={item.src} type="button" aria-pressed={selected===i} onClick={()=>{setSelected(i);if(!item.mobile)setDevice("desktop")}}>{locale === "es" ? ({"Overview":"Vista general","Solutions":"Soluciones","Concept studies":"Estudios conceptuales","Creative process":"Proceso creativo"} as Record<string,string>)[item.label]??item.label : item.label}</button>)}</div>}
     {view.mobile&&<div role="group" aria-label={t("Device view", "Vista de dispositivo")} className={styles.views}><button type="button" aria-pressed={!mobile} onClick={()=>setDevice("desktop")}>{t("Desktop", "Escritorio")}</button><button type="button" aria-pressed={mobile} onClick={()=>setDevice("mobile")}>{t("Mobile", "Móvil")}</button></div>}
   </div>}
 </figure>
}
