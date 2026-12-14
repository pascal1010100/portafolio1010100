"use client"
import { createContext, useContext, useEffect, useState } from "react"
import type { ReactNode } from "react"
type Inquiry = { service: string; reference?: string; revision: number }
type Experience = { activeService: number; setActiveService: (index:number)=>void; playing: boolean; reduced: boolean; toggle: () => void; inquiry: Inquiry | null; chooseInquiry: (service:string,reference?:string)=>void }
const ExperienceContext = createContext<Experience | null>(null)
export function useContinuumExperience() {
  const value = useContext(ExperienceContext)
  if (!value) throw new Error("ContinuumExperience is required")
  return value
}
export default function ContinuumExperience({ children, className }: {children:ReactNode; className:string}) {
  const [activeService,setActiveService]=useState(0)
  const [paused, setPaused] = useState(false)
  const [inquiry,setInquiry]=useState<Inquiry|null>(null)
  const [reduced, setReduced] = useState(false)
  useEffect(()=>{
    const preference = window.matchMedia("(prefers-reduced-motion: reduce)")
    const sync = ()=>setReduced(preference.matches)
    sync()
    preference.addEventListener("change",sync)
    return ()=>preference.removeEventListener("change",sync)
  },[])
  const playing = !paused && !reduced
  return <ExperienceContext.Provider value={{activeService,setActiveService,playing,reduced,toggle:()=>setPaused(p=>!p),inquiry,chooseInquiry:(service,reference)=>setInquiry(previous=>({service,reference,revision:(previous?.revision??0)+1}))}}>
    <main id="top" className={className} data-experience-motion={playing?"live":"still"}>{children}</main>
  </ExperienceContext.Provider>
}
