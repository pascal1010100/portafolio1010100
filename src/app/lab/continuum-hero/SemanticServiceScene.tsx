"use client"

import { useId, useRef, useEffect, useState } from "react"
import { motion, useTransform } from "framer-motion"
import type { MotionValue } from "framer-motion"
import styles from "./ServiceExperience.module.css"
import NeuralCore from "./NeuralCore"

const names=["websites","applications","automation","ai-integration"] as const
type Point = readonly [number,number]
const outputs=[
  {x:345,y:61,label:"Availability",icon:"box",id:"availability"},
  {x:345,y:150,label:"Confirmation",icon:"message",id:"confirmation"},
  {x:345,y:239,label:"Reports",icon:"chart",id:"reports"},
] as const
const cycle=5.6
const duration=cycle
const ease="linear" as const

// Every branch belongs to the same example event: receive, process, distribute.
function Flow({from,to,start,end,live,source,destination}:{from:Point;to:Point;start:number;end:number;live:boolean;source:string;destination:string}){
  const middle=(from[0]+to[0])/2
  const route="M"+from.join(" ")+" C"+middle+" "+from[1]+" "+middle+" "+to[1]+" "+to.join(" ")
  const samples=Array.from({length:9},(_,i)=>{
    const t=i/8,u=1-t
    return {x:u*u*u*from[0]+3*u*u*t*middle+3*u*t*t*middle+t*t*t*to[0],y:(u*u*u+3*u*u*t)*from[1]+(3*u*t*t+t*t*t)*to[1]}
  })
  const times=[0,...samples.map((_,i)=>start+(end-start)*i/8),1]
  const cx=[from[0],...samples.map(p=>p.x),to[0]]
  const cy=[from[1],...samples.map(p=>p.y),to[1]]
  return <g>
    <path d={route} stroke="currentColor" strokeOpacity=".25" strokeWidth="1.5" fill="none" data-service-connection data-source={source} data-destination={destination}/>
    <motion.path d={route} stroke="currentColor" strokeWidth="2" fill="none" initial={false} animate={{opacity:live?[.12,.12,.84,.45,.12]:.36}} transition={live?{duration,repeat:Infinity,ease,times:[0,start,(start+end)/2,end,1]}:{duration:0}}/>
    <motion.circle data-service-packet data-destination={destination} r="3.8" fill="#e7fff4" initial={false}
      animate={live?{cx,cy,opacity:[0,0,1,1,1,1,1,1,1,0,0]}:{cx:samples[4].x,cy:samples[4].y,opacity:.8}}
      transition={live?{duration,repeat:Infinity,ease,times}:{duration:0}}/>
  </g>
}

function Icon({kind}:{kind:string}){
  if(kind==="document")return <path d="M-10 -13H4L11 -6V13H-10Z M4 -13V-6H11M-5 0H6M-5 5H6" />
  if(kind==="calendar")return <g><rect x="-12" y="-10" width="24" height="22" rx="3"/><path d="M-12 -3H12M-6 -13V-7M6 -13V-7M-6 3H-3M3 3H6M-6 8H-3"/></g>
  if(kind==="message")return <path d="M-12 -10H12V7H0L-7 13V7H-12Z M-6 -3H6M-6 2H3" />
  if(kind==="box")return <path d="M0 -13L13 -6V7L0 14L-13 7V-6Z M-13 -6L0 1L13 -6M0 1V14M-6 -10L7 -3" />
  return <path d="M-12 -12V12H13M-6 5V-1M0 5V-7M6 5V-11" />
}

function Panel({x,y,w,h,fill,children}:{x:number;y:number;w:number;h:number;fill:string;children?:React.ReactNode}){
  return <g transform={"translate("+x+" "+y+")"}>
    <rect x="6" y="7" width={w} height={h} rx="10" fill="#08131e" stroke="currentColor" strokeOpacity=".19"/>
    <path data-panel-depth d={"M"+w+" 10L"+(w+6)+" 17V"+(h-3)+"Q"+(w+6)+" "+(h+7)+" "+(w-4)+" "+(h+7)+"H16L10 "+h+"H"+(w-10)+"Q"+w+" "+h+" "+w+" "+(h-10)+"Z"} fill="currentColor" fillOpacity=".12" stroke="currentColor" strokeOpacity=".23"/>
    <rect width={w} height={h} rx="10" fill={fill} stroke="currentColor" strokeOpacity=".62"/>
    <path d={"M12 1H"+(w-12)} stroke="#effaff" strokeOpacity=".44" strokeLinecap="round"/>
    {children}
  </g>
}

export default function SemanticServiceScene({active,playing,color,x,y}:{active:number;playing:boolean;color:MotionValue<string>;x:MotionValue<number>;y:MotionValue<number>}){
  const id=useId()
  const ref=useRef<SVGSVGElement>(null)
  const [visible,setVisible]=useState(false)
  const [documentVisible,setDocumentVisible]=useState(true)
  useEffect(()=>{const sync=()=>setDocumentVisible(!document.hidden);sync();document.addEventListener("visibilitychange",sync);return ()=>document.removeEventListener("visibilitychange",sync)},[])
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
  const live=playing&&visible&&documentVisible
  const transition=playing?{duration:.46,ease:[.22,1,.36,1] as [number,number,number,number]}:{duration:0}
  return <motion.svg ref={ref} viewBox="0 0 420 320" className={styles.geometry} style={{color}} data-service-geometry>
    <defs>
      <linearGradient id={id+"-glass"} x1="0" y1="0" x2="1" y2="1"><stop stopColor="currentColor" stopOpacity=".29"/><stop offset=".24" stopColor="#233646"/><stop offset=".55" stopColor="#111f2c"/><stop offset="1" stopColor="#080f18"/></linearGradient>
      <radialGradient id={id+"-glow"}><stop stopColor="currentColor" stopOpacity=".12"/><stop offset="1" stopColor="currentColor" stopOpacity="0"/></radialGradient>
      <linearGradient id={id+"-line"}><stop stopColor="currentColor" stopOpacity=".2"/><stop offset=".5" stopColor="currentColor" stopOpacity=".9"/><stop offset="1" stopColor="currentColor" stopOpacity=".25"/></linearGradient>
    </defs>
    <ellipse cx="210" cy="150" rx="207" ry="148" fill={"url(#"+id+"-glow)"}/>
    <motion.g data-service-camera style={{x:dx,y:dy}}>
      {names.map((name,i)=><motion.g key={name} data-service-scene={name} data-selected={active===i?"true":"false"} initial={false} animate={{opacity:active===i?1:0,scale:active===i?1:.94,y:active===i?0:8}} transition={transition} style={{transformOrigin:"210px 160px"}}>
        {i===0&&<>
          <text x="210" y="24" className={styles.sceneEyebrow}>EXAMPLE · VISIT TO INQUIRY</text>
          <Panel x={32} y={48} w={288} h={196} fill={fill}>
            <path d="M0 29H288" stroke="currentColor" strokeOpacity=".36"/>
            {[13,24,35].map(v=><circle key={v} cx={v} cy="15" r="2.6" fill="currentColor" opacity=".7"/>)}
            <rect x="88" y="10" width="124" height="10" rx="5" fill="#d5e8f5" opacity=".12"/>
            <rect x="14" y="43" width="149" height="94" rx="5" fill="currentColor" opacity=".13"/>
            <path d="M14 120L55 78L82 103L117 61L163 109V137H14Z" fill="currentColor" opacity=".22"/>
            <rect x="177" y="49" width="90" height="8" rx="3" fill="currentColor" opacity=".75"/>
            <path d="M177 72H263M177 83H252M177 94H238" stroke="currentColor" strokeOpacity=".4" strokeLinecap="round"/>
            <motion.rect data-web-action="desktop" x="177" y="108" width="72" height="23" rx="11" fill="currentColor" initial={false} animate={{opacity:live&&active===0?[.45,.45,.98,.45,.45]:.65}} transition={live&&active===0?{duration,repeat:Infinity,times:[0,.16,.24,.38,1]}:{duration:0}}/>
            <text x="213" y="123" fill="#09141d" textAnchor="middle" fontSize="9" fontWeight="600">Contact</text>
            <motion.g initial={false} animate={{x:live&&active===0?[38,38,0,0,38]:0,y:live&&active===0?[28,28,0,0,28]:0,opacity:live&&active===0?[0,.9,1,0,0]:0}} transition={live&&active===0?{duration,repeat:Infinity,times:[0,.07,.24,.4,1]}:{duration:0}}>
              <path d="M210 124L210 140L215 135L220 144L223 142L218 134L225 134Z" fill="#eefaff" stroke="#12232e" strokeWidth="1"/>
            </motion.g>
            <path d="M14 155H267M14 169H133M14 180H110" stroke="currentColor" strokeOpacity=".26"/>
          </Panel>
          <Panel x={296} y={108} w={90} h={157} fill={fill}>
            <path d="M31 8H59" stroke="currentColor" strokeWidth="3" strokeLinecap="round" opacity=".55"/>
            <rect x="9" y="23" width="72" height="51" rx="4" fill="currentColor" opacity=".19"/>
            <path d="M10 65L28 43L42 57L62 35L80 60V74H10Z" fill="currentColor" opacity=".26"/>
            <path d="M11 87H78M11 98H64" stroke="currentColor" strokeOpacity=".6" strokeLinecap="round"/>
            <motion.rect data-web-action="mobile" x="11" y="111" width="68" height="20" rx="10" fill="currentColor" initial={false} animate={{opacity:live&&active===0?[.5,.5,.98,.5,.5]:.65}} transition={live&&active===0?{duration,repeat:Infinity,times:[0,.42,.55,.68,1]}:{duration:0}}/>
            <text x="45" y="124" fontSize="9" textAnchor="middle" fontWeight="600" fill="#09141d">Contact</text>
            <motion.circle cx="45" cy="121" r="12" fill="none" stroke="#f0fcff" strokeWidth="1.3" initial={false} animate={{opacity:live&&active===0?[0,0,.9,0,0]:0}} transition={live&&active===0?{duration,repeat:Infinity,times:[0,.45,.55,.7,1]}:{duration:0}}/>
            <path d="M32 145H58" stroke="currentColor" strokeOpacity=".6" strokeLinecap="round"/>
          </Panel>
          <text x="175" y="274" className={styles.sceneLabel}>Website</text><text x="341" y="287" className={styles.sceneLabel}>Mobile</text>
          <motion.g data-web-result initial={false} animate={{opacity:live&&active===0?[0,0,1,1,0]:1}} transition={live&&active===0?{duration,repeat:Infinity,times:[0,.57,.7,.91,1]}:{duration:0}}>
            <rect x="130" y="291" width="160" height="24" rx="12" fill="#152a32" stroke="currentColor" strokeOpacity=".4"/>
            <path d="M142 302l4 4 7-8" fill="none" stroke="currentColor" strokeWidth="1.5"/>
            <text x="219" y="306" className={styles.sceneEyebrow}>INQUIRY READY</text>
          </motion.g>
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
          <Flow from={[210,111]} to={[210,130]} start={.1} end={.26} live={live&&active===1} source="interface" destination="process"/>
          <Flow from={[210,197]} to={[210,216]} start={.37} end={.53} live={live&&active===1} source="process" destination="data"/>
          <Flow from={[295,216]} to={[295,197]} start={.64} end={.75} live={live&&active===1} source="data" destination="process"/>
          <Flow from={[295,130]} to={[295,111]} start={.78} end={.9} live={live&&active===1} source="process" destination="interface"/>
          <Panel x={65} y={130} w={290} h={67} fill={fill}>
            <text x="145" y="20" className={styles.sceneLabel}>Processes</text>
            {[45,145,245].map((v,i)=><g key={v}><rect x={v-25} y="30" width="50" height="25" rx="5" fill="currentColor" opacity=".17"/><path d={"M"+(v-8)+" 42H"+(v+8)} stroke="currentColor" strokeWidth="2"/>{i<2&&<path d={"M"+(v+28)+" 42H"+(v+72)} stroke="currentColor" strokeOpacity=".65"/>}</g>)}
          </Panel>
          <Panel x={102} y={216} w={216} h={73} fill={fill}>
            <text x="108" y="19" className={styles.sceneLabel}>Data</text>
            {[43,108,173].map(v=><g key={v} stroke="currentColor" strokeOpacity=".7" fill="#15232e"><path d={"M"+(v-21)+" 36V55Q"+v+" 68 "+(v+21)+" 55V36Z"}/><ellipse cx={v} cy="36" rx="21" ry="7"/><path d={"M"+(v-21)+" 46Q"+v+" 59 "+(v+21)+" 46"} fill="none"/></g>)}
          </Panel>
          <text x="210" y="311" className={styles.sceneEyebrow}>INPUT · PROCESS · SAVE · CONFIRM</text>
        </>}
        {i===2&&<>
          <text x="210" y="19" className={styles.sceneEyebrow}>EXAMPLE · ONE NEW BOOKING</text>
          <Flow from={[96,150]} to={[153,150]} start={.06} end={.29} live={live&&active===2} source="booking" destination="workflow"/>
          {outputs.map((node,n)=><Flow key={node.id} from={[225,150]} to={[314,node.y]} start={.43+n*.035} end={.70+n*.045} live={live&&active===2} source="workflow" destination={node.id}/>)}
          <Panel x={34} y={122} w={62} h={56} fill={fill}>
            <motion.rect x="1" y="1" width="60" height="54" rx="9" fill="currentColor" initial={false} animate={{opacity:live&&active===2?[.07,.32,.07,.07]:.12}} transition={live&&active===2?{duration,repeat:Infinity,times:[0,.06,.29,1]}:{duration:0}}/>
            <g transform="translate(31 28)" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" fill="none"><Icon kind="calendar"/></g>
          </Panel>
          <text x="65" y="198" className={styles.sceneLabel}>Booking</text>
          <Panel x={153} y={114} w={72} h={72} fill={fill}>
            <motion.rect x="1" y="1" width="70" height="70" rx="9" fill="currentColor" initial={false} animate={{opacity:live&&active===2?[.06,.06,.34,.12,.06]:.18}} transition={live&&active===2?{duration,repeat:Infinity,times:[0,.28,.36,.52,1]}:{duration:0}}/>
            <path d="M38 12L20 38H34L29 60L54 30H39Z" fill="currentColor" opacity=".95"/>
          </Panel>
          <text x="189" y="207" className={styles.sceneLabel}>Workflow</text>
          {outputs.map((node,n)=><g key={node.id}>
            <Panel x={node.x-31} y={node.y-28} w={62} h={56} fill={fill}>
              <motion.rect x="1" y="1" width="60" height="54" rx="9" fill="currentColor" initial={false} animate={{opacity:live&&active===2?[.06,.06,.34,.16,.06]:.14}} transition={live&&active===2?{duration,repeat:Infinity,times:[0,.67+n*.045,.73+n*.045,.9,1]}:{duration:0}}/>
              <g transform="translate(31 28)" stroke="currentColor" strokeWidth="1.65" strokeLinecap="round" strokeLinejoin="round" fill="none"><Icon kind={node.icon}/></g>
            </Panel>
            <text x={node.x} y={node.y+44} className={styles.sceneLabel}>{node.label}</text>
          </g>)}
          <text x="210" y="309" className={styles.sceneEyebrow}>RECEIVE → PROCESS → UPDATE</text>
        </>}
        {i===3&&<>
          <text x="210" y="25" className={styles.sceneEyebrow}>AI · GROUNDED IN YOUR BUSINESS</text>
          <Flow from={[94,100]} to={[147,150]} start={.05} end={.27} live={live&&active===3} source="question" destination="ai"/>
          <Flow from={[94,216]} to={[147,150]} start={.12} end={.34} live={live&&active===3} source="knowledge" destination="ai"/>
          <Flow from={[273,150]} to={[326,100]} start={.56} end={.78} live={live&&active===3} source="ai" destination="answer"/>
          <Flow from={[273,150]} to={[326,216]} start={.65} end={.87} live={live&&active===3} source="ai" destination="review"/>
          {([{x:63,y:100,label:"Question",icon:"message"},{x:63,y:216,label:"Knowledge",icon:"document"},{x:357,y:100,label:"Answer",icon:"message"},{x:357,y:216,label:"Review",icon:"document"}] as const).map(node=><g key={node.label}>
            <Panel x={node.x-31} y={node.y-27} w={62} h={54} fill={fill}>
              <g transform="translate(31 27)" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" fill="none"><Icon kind={node.icon}/></g>
            </Panel>
            <text x={node.x} y={node.y+44} className={styles.sceneLabel}>{node.label}</text>
          </g>)}
          <NeuralCore live={live&&active===3} x={x} y={y}/>
          <text x="210" y="238" className={styles.sceneLabel}>AI</text>
          <text x="210" y="302" className={styles.sceneEyebrow}>UNDERSTAND · RESPOND · ASSIST</text>
        </>}
      </motion.g>)}
    </motion.g>
  </motion.svg>
}
