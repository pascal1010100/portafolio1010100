"use client"

import Link from "next/link"
import { useRouter } from "next/navigation"
import type { ComponentProps } from "react"

type Props = Omit<ComponentProps<typeof Link>, "href" | "onNavigate"> & {href:string;slug:string}
const transitionName="continuum-project-cover"
type NativeTransition={finished:Promise<void>;skipTransition:()=>void}
type TransitionDocument=Document & {startViewTransition?:(update:()=>Promise<void>)=>NativeTransition}

/** Keep the existing Next navigation as the fallback. Only the matched image moves. */
export function ProjectTransitionLink({href,slug,...props}:Props){
 const router=useRouter()
 return <Link {...props} href={href} onNavigate={event=>{
   const doc=document as TransitionDocument
   const root=doc.documentElement
   if(typeof doc.startViewTransition!=="function"||window.matchMedia("(prefers-reduced-motion: reduce)").matches||root.hasAttribute("data-project-transition"))return
   const source=Array.from(doc.querySelectorAll<HTMLElement>("[data-project-cover]")).find(el=>el.dataset.projectCover===slug)
   if(!source)return
   const rect=source.getBoundingClientRect()
   // Offscreen images should not fly in from outside the viewport.
   if(rect.bottom<=0||rect.top>=window.innerHeight||rect.width<=0)return
   event.preventDefault()
   const targetSelector=/^\/(?:es\/)?projects#/.test(href)?"[data-archive-camera][data-project-cover]":"[data-case-cover][data-project-cover]"
   let destination:HTMLElement|undefined
   let navigated=false
   const navigate=()=>{if(!navigated){navigated=true;router.push(href)}}
   const cleanup=()=>{
     source.style.removeProperty("view-transition-name")
     destination?.style.removeProperty("view-transition-name")
     root.removeAttribute("data-project-transition")
   }
   source.style.setProperty("view-transition-name",transitionName)
   root.setAttribute("data-project-transition","true")
   try{
     const transition=doc.startViewTransition(async()=>{
       source.style.removeProperty("view-transition-name")
       await new Promise<void>(resolve=>{
         let done=false
         let decoding=false
         const finish=()=>{if(done)return;done=true;observer.disconnect();window.clearTimeout(timeout);resolve()}
         const find=()=>{
           if(done||decoding)return
           const candidate=Array.from(doc.querySelectorAll<HTMLElement>(targetSelector)).find(el=>el!==source&&el.dataset.projectCover===slug)
           if(!candidate)return
           destination=candidate
           destination.style.setProperty("view-transition-name",transitionName)
           decoding=true
           const image=destination.querySelector("img")
           // A slow image must not hold the browser's navigation snapshot open.
           Promise.race([image?.decode().catch(()=>{})??Promise.resolve(),new Promise<void>(r=>window.setTimeout(r,250))]).then(()=>requestAnimationFrame(()=>requestAnimationFrame(finish)))
         }
         const observer=new MutationObserver(find)
         const timeout=window.setTimeout(finish,1100)
         observer.observe(doc.body,{childList:true,subtree:true,attributes:true,attributeFilter:["data-project-cover"]})
         navigate()
         find()
       })
     })
     void transition.finished.catch(()=>{}).finally(cleanup)
   }catch{
     cleanup()
     navigate()
   }
 }}/>
}
