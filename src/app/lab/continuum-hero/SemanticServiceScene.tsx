"use client"

import { useId, useRef, useEffect, useState } from "react"
import { motion, useTransform } from "framer-motion"
import type { MotionValue } from "framer-motion"
import styles from "./ServiceExperience.module.css"

const names=["websites","applications","automation"] as const
const nodes=[
  {x:76,y:72,label:"Bookings",icon:"calendar"},
  {x:344,y:72,label:"Messages",icon:"message"},
  {x:76,y:228,label:"Inventory",icon:"box"},
  {x:344,y:228,label:"Reports",icon:"chart"},
] as const

function Icon({kind}:{kind:string}){
  if(kind==="calendar")return <g><rect x="-12" y="-10" width="24" height="22" rx="3"/><path d="M-12 -3H12M-6 -13V-7M6 -13V-7M-6 3H-3M3 3H6M-6 8H-3"/></g>
  if(kind==="message")return <path d="M-12 -10H12V7H0L-7 13V7H-12Z M-6 -3H6M-6 2H3" />
  if(kind==="box")return <path d="M0 -13L13 -6V7L0 14L-13 7V-6Z M-13 -6L0 1L13 -6M0 1V14M-6 -10L7 -3" />
  return <path d="M-12 -12V12H13M-6 5V-1M0 5V-7M6 5V-11" />
}

function Panel({x,y,w,h,fill,children}:{x:number;y:number;w:number;h:number;fill:string;children?:React.ReactNode}){
  return <g transform={"translate("+x+" "+y+")"}>
    <rect x="3" y="6" width={w} height={h} rx="10" fill="#030609" opacity=".8"/>
    <rect width={w} height={h} rx="10" fill={fill} stroke="currentColor" strokeOpacity=".62"/>
    <path d={"M12 1H"+(w-12)} stroke="#effaff" strokeOpacity=".44" strokeLinecap="round"/>
    {children}
  </g>
}

export default function SemanticServiceScene({active,playing,color,x,y}:{active:number;playing:boolean;color:MotionValue<string>;x:MotionValue<number>;y:MotionValue<number>}){
  const id=useId()
  const ref=useRef<SVGSVGElement>(null)
  const [visible,setVisible]=useState(false)
  useEffect(()=>{
    const svg=ref.current
    if(!svg)return
    const observer=new IntersectionObserver(([entry])=>setVisible(entry.isIntersecting),{threshold:.15})
    observer.observe(svg)
    return ()=>observer.disconnect()
  },[])
  const dx=useTransform(x,[-1,1],[-7,7])
  const dy=useTransform(y,[-1,1],[-5,5])
  const fill="url(#"+id+"-glass)"
  const live=playing&&visible
  const transition=playing?{duration:.46,ease:[.22,1,.36,1] as [number,number,number,number]}:{duration:0}
  return <motion.svg ref={ref} viewBox="0 0 420 320" className={styles.geometry} style={{color}} data-service-geometry>
    <defs>
      <linearGradient id={id+"-glass"} x1="0" y1="0" x2="1" y2="1"><stop stopColor="currentColor" stopOpacity=".21"/><stop offset=".48" stopColor="#14232e"/><stop offset="1" stopColor="#080f18"/></linearGradient>
      <radialGradient id={id+"-glow"}><stop stopColor="currentColor" stopOpacity=".12"/><stop offset="1" stopColor="currentColor" stopOpacity="0"/></radialGradient>
      <linearGradient id={id+"-line"}><stop stopColor="currentColor" stopOpacity=".2"/><stop offset=".5" stopColor="currentColor" stopOpacity=".9"/><stop offset="1" stopColor="currentColor" stopOpacity=".25"/></linearGradient>
    </defs>
    <ellipse cx="210" cy="150" rx="207" ry="148" fill={"url(#"+id+"-glow)"}/>
    <motion.g data-service-camera style={{x:dx,y:dy}}>
      {names.map((name,i)=><motion.g key={name} data-service-scene={name} data-selected={active===i?"true":"false"} initial={false} animate={{opacity:active===i?1:0,scale:active===i?1:.94,y:active===i?0:8}} transition={transition} style={{transformOrigin:"210px 160px"}}>
        {i===0&&<>
          <Panel x={32} y={48} w={288} h={196} fill={fill}>
            <path d="M0 29H288" stroke="currentColor" strokeOpacity=".36"/>
            {[13,24,35].map(v=><circle key={v} cx={v} cy="15" r="2.6" fill="currentColor" opacity=".7"/>)}
            <rect x="88" y="10" width="124" height="10" rx="5" fill="#d5e8f5" opacity=".12"/>
            <rect x="14" y="43" width="149" height="94" rx="5" fill="currentColor" opacity=".13"/>
            <path d="M14 120L55 78L82 103L117 61L163 109V137H14Z" fill="currentColor" opacity=".22"/>
            <rect x="177" y="49" width="90" height="8" rx="3" fill="currentColor" opacity=".75"/>
            <path d="M177 72H263M177 83H252M177 94H238" stroke="currentColor" strokeOpacity=".4" strokeLinecap="round"/>
            <motion.rect x="177" y="108" width="72" height="23" rx="11" fill="currentColor" initial={false} animate={{opacity:live&&active===0?[.3,.85,.3]:.65}} transition={live&&active===0?{duration:2.7,repeat:Infinity}:{duration:0}}/>
            <path d="M14 155H267M14 169H133M14 180H110" stroke="currentColor" strokeOpacity=".26"/>
          </Panel>
          <Panel x={296} y={108} w={90} h={157} fill={fill}>
            <path d="M31 8H59" stroke="currentColor" strokeWidth="3" strokeLinecap="round" opacity=".55"/>
            <rect x="9" y="23" width="72" height="51" rx="4" fill="currentColor" opacity=".19"/>
            <path d="M10 65L28 43L42 57L62 35L80 60V74H10Z" fill="currentColor" opacity=".26"/>
            <path d="M11 87H78M11 98H64" stroke="currentColor" strokeOpacity=".6" strokeLinecap="round"/>
            <rect x="11" y="111" width="68" height="20" rx="10" fill="currentColor" opacity=".65"/>
            <path d="M32 145H58" stroke="currentColor" strokeOpacity=".6" strokeLinecap="round"/>
          </Panel>
          <text x="175" y="278" className={styles.sceneLabel}>Website</text><text x="341" y="288" className={styles.sceneLabel}>Mobile</text>
        </>}
        {i===1&&<>
          <motion.g initial={false} animate={{y:live&&active===1?[-2,2,-2]:0}} transition={live&&active===1?{duration:4,repeat:Infinity}:{duration:0}}>
            <Panel x={90} y={24} w={240} h={86} fill={fill}>
              <text x="120" y="20" className={styles.sceneLabel}>Interface</text>
              <rect x="14" y="31" width="48" height="42" rx="4" fill="currentColor" opacity=".16"/>
              <path d="M76 35H225M76 46H185M76 57H206" stroke="currentColor" strokeOpacity=".45"/>
              <rect x="76" y="65" width="58" height="10" rx="5" fill="currentColor" opacity=".65"/>
            </Panel>
          </motion.g>
          <path d="M125 115V129M210 115V129M295 115V129M125 201V215M210 201V215M295 201V215" stroke="currentColor" strokeDasharray="3 4" opacity=".64"/>
          <Panel x={65} y={130} w={290} h={67} fill={fill}>
            <text x="145" y="20" className={styles.sceneLabel}>Business logic</text>
            {[45,145,245].map((v,i)=><g key={v}><rect x={v-25} y="30" width="50" height="25" rx="5" fill="currentColor" opacity=".17"/><path d={"M"+(v-8)+" 42H"+(v+8)} stroke="currentColor" strokeWidth="2"/>{i<2&&<path d={"M"+(v+28)+" 42H"+(v+72)} stroke="currentColor" strokeOpacity=".65"/>}</g>)}
          </Panel>
          <Panel x={102} y={216} w={216} h={73} fill={fill}>
            <text x="108" y="19" className={styles.sceneLabel}>Data</text>
            {[43,108,173].map(v=><g key={v} stroke="currentColor" strokeOpacity=".7" fill="#15232e"><path d={"M"+(v-21)+" 36V55Q"+v+" 68 "+(v+21)+" 55V36Z"}/><ellipse cx={v} cy="36" rx="21" ry="7"/><path d={"M"+(v-21)+" 46Q"+v+" 59 "+(v+21)+" 46"} fill="none"/></g>)}
          </Panel>
        </>}
        {i===2&&<>
          {nodes.map((node,n)=>{
            const bendY=node.y<150?102:198
            const route="M"+node.x+" "+node.y+" C"+node.x+" "+bendY+" 210 "+bendY+" 210 150"
            return <g key={node.label}>
              <path d={route} stroke={"url(#"+id+"-line)"} strokeWidth="1.8" fill="none" data-service-connection/>
              <motion.circle data-service-packet r="3.4" fill="#ebfff7" initial={false} animate={live&&active===2?{offsetDistance:["0%","100%"],opacity:[0,1,1,0]}:{offsetDistance:"50%",opacity:.8}} style={{offsetPath:'path("'+route+'")',offsetRotate:"0deg"}} transition={live&&active===2?{duration:1.8+n*.24,repeat:Infinity,delay:n*.3,ease:"linear"}:{duration:0}}/>
              <Panel x={node.x-31} y={node.y-28} w={62} h={56} fill={fill}>
                <g transform="translate(31 28)" stroke="currentColor" strokeWidth="1.65" strokeLinecap="round" strokeLinejoin="round" fill="none"><Icon kind={node.icon}/></g>
              </Panel>
              <text x={node.x} y={node.y+44} className={styles.sceneLabel}>{node.label}</text>
            </g>
          })}
          <Panel x={175} y={114} w={70} h={72} fill={fill}>
            <path d="M36 12L20 38H34L29 60L52 30H37Z" fill="currentColor" opacity=".9"/>
          </Panel>
          <text x="210" y="207" className={styles.sceneLabel}>Connected</text>
        </>}
      </motion.g>)}
    </motion.g>
  </motion.svg>
}
