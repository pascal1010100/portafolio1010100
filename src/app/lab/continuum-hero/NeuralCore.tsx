"use client"

import { useId } from "react"
import { motion, useTransform } from "framer-motion"
import type { MotionValue } from "framer-motion"

// A deterministic Fibonacci sphere, projected into the shared SVG stage.
// Depth controls point size and opacity; no extra WebGL context or random hydration.
const points=Array.from({length:26},(_,i)=>{
  const z=1-2*(i+.5)/26
  const radius=Math.sqrt(1-z*z)
  const angle=i*Math.PI*(3-Math.sqrt(5))
  return {x:radius*Math.cos(angle),y:radius*Math.sin(angle),z}
})
type Projected={x:number;y:number;z:number}
function project(px:number,py:number):Projected[]{
  const ax=.45+py*.42,ay=px*.62
  const sx=Math.sin(ax),cx=Math.cos(ax),sy=Math.sin(ay),cy=Math.cos(ay)
  return points.map(p=>{
    const xx=p.x*cy+p.z*sy,zz=p.z*cy-p.x*sy
    const y=p.y*cx+zz*sx,z=zz*cx-p.y*sx
    const scale=54/(1-z*.15)
    return {x:xx*scale,y:y*scale,z}
  })
}
const connections=points.flatMap((p,i)=>points.slice(i+1).flatMap((q,j)=>{
  const distance=Math.hypot(p.x-q.x,p.y-q.y,p.z-q.z)
  return distance<.86?[{a:i,b:i+j+1}]:[]
}))
const cycle=5.6

function NeuralEdge({a,b,index,positions,live}:{a:number;b:number;index:number;positions:MotionValue<Projected[]>;live:boolean}){
  const d=useTransform(positions,p=>"M"+p[a].x.toFixed(2)+" "+p[a].y.toFixed(2)+"L"+p[b].x.toFixed(2)+" "+p[b].y.toFixed(2))
  const depth=useTransform(positions,p=>.18+(p[a].z+p[b].z+2)*.17)
  const highlighted=(a+b)%5===0
  return <motion.path data-neural-edge d={d} stroke="currentColor" strokeOpacity={depth} strokeWidth={highlighted?1.45:.8} fill="none" initial={false} animate={{opacity:live&&highlighted?[.62,.62,1,.62,.62]:1}} transition={live&&highlighted?{duration:cycle,repeat:Infinity,times:[0,.32+(index%3)*.025,.46+(index%3)*.02,.61,1]}:{duration:0}}/>
}
function NeuralNode({index,positions,live}:{index:number;positions:MotionValue<Projected[]>;live:boolean}){
  const cx=useTransform(positions,p=>p[index].x)
  const cy=useTransform(positions,p=>p[index].y)
  const r=useTransform(positions,p=>1.6+(p[index].z+1)*.8)
  const fillOpacity=useTransform(positions,p=>.48+(p[index].z+1)*.22)
  return <motion.circle data-neural-node cx={cx} cy={cy} r={r} fillOpacity={fillOpacity} fill={index%5===0?"#eff7ff":"currentColor"} initial={false} animate={{opacity:live&&index%4===0?[.55,.55,1,.65,.55]:1}} transition={live&&index%4===0?{duration:cycle,repeat:Infinity,times:[0,.32,.48,.65,1]}:{duration:0}}/>
}
export default function NeuralCore({live,x,y}:{live:boolean;x:MotionValue<number>;y:MotionValue<number>}){
  const id=useId()
  const positions=useTransform([x,y],values=>project(values[0] as number,values[1] as number))
  return <g transform="translate(210 150)" data-neural-core>
    <defs>
      <radialGradient id={id+"-body"} cx=".32" cy=".24" r=".8">
        <stop stopColor="#9dbfff" stopOpacity=".28"/>
        <stop offset=".48" stopColor="#283a5d" stopOpacity=".75"/>
        <stop offset="1" stopColor="#0b1423" stopOpacity=".95"/>
      </radialGradient>
      <linearGradient id={id+"-rim"} x2="1" y2="1">
        <stop stopColor="#e8f3ff" stopOpacity=".9"/><stop offset=".48" stopColor="currentColor" stopOpacity=".22"/><stop offset="1" stopColor="#6e9edb" stopOpacity=".65"/>
      </linearGradient>
    </defs>
    <ellipse cy="75" rx="50" ry="9" fill="currentColor" opacity=".07"/>
    <circle r="63" fill={"url(#"+id+"-body)"} stroke={"url(#"+id+"-rim)"} strokeWidth="1.2"/>
    <ellipse rx="69" ry="29" transform="rotate(-28)" stroke="currentColor" strokeOpacity=".18" fill="none"/>
    <motion.g data-neural-network initial={false} animate={{rotate:live?[-5,5,-5]:0}} transition={live?{duration:cycle,repeat:Infinity,ease:"easeInOut"}:{duration:0}} style={{transformOrigin:"0px 0px"}}>
      {connections.map(({a,b},index)=><NeuralEdge key={a+"-"+b} a={a} b={b} index={index} positions={positions} live={live}/>)}
      {points.map((_,i)=><NeuralNode key={i} index={i} positions={positions} live={live}/>)}
    </motion.g>
    <motion.circle r="10" fill="#d4e6ff" initial={false} animate={{opacity:live?[.06,.06,.42,.1,.06]:.16}} transition={live?{duration:cycle,repeat:Infinity,times:[0,.3,.46,.62,1]}:{duration:0}}/>
    <circle r="3.3" fill="#edf7ff"/>
  </g>
}
