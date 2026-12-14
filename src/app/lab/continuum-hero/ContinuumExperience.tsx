"use client"
import { createContext, useContext, useEffect, useState } from "react"
import type { ReactNode } from "react"
type Experience = { playing: boolean; reduced: boolean; toggle: () => void }
const ExperienceContext = createContext<Experience | null>(null)
export function useContinuumExperience() {
  const value = useContext(ExperienceContext)
  if (!value) throw new Error("ContinuumExperience is required")
  return value
}
export default function ContinuumExperience({ children, className }: {children:ReactNode; className:string}) {
  const [paused, setPaused] = useState(false)
  const [reduced, setReduced] = useState(false)
  useEffect(()=>{
    const preference = window.matchMedia("(prefers-reduced-motion: reduce)")
    const sync = ()=>setReduced(preference.matches)
    sync()
    preference.addEventListener("change",sync)
    return ()=>preference.removeEventListener("change",sync)
  },[])
  const playing = !paused && !reduced
  return <ExperienceContext.Provider value={{playing,reduced,toggle:()=>setPaused(p=>!p)}}>
    <main id="top" className={className} data-experience-motion={playing?"live":"still"}>{children}</main>
  </ExperienceContext.Provider>
}
