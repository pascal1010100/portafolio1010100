"use client"

import { useId } from "react"
import { motion } from "framer-motion"

// A deterministic Fibonacci sphere, projected into the shared SVG stage.
// Depth controls point size and opacity; no extra WebGL context or random hydration.
const points=Array.from({length:26},(_,i)=>{
  const z=1-2*(i+.5)/26
  const radius=Math.sqrt(1-z*z)
  const angle=i*Math.PI*(3-Math.sqrt(5))
  return {x:radius*Math.cos(angle),y:radius*Math.sin(angle),z}
})
const projected=points.map(p=>{
  const z=p.z*.9-p.y*.435
  const y=p.y*.9+p.z*.435
  const scale=54/(1-z*.15)
  return {x:p.x*scale,y:y*scale,z}
})
const connections=points.flatMap((p,i)=>points.slice(i+1).flatMap((q,j)=>{
  const distance=Math.hypot(p.x-q.x,p.y-q.y,p.z-q.z)
  return distance<.86?[{a:i,b:i+j+1}]:[]
}))
const cycle=5.6

export default function NeuralCore({live}:{live:boolean}){
  const id=useId()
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
      {connections.map(({a,b},index)=>{
        const p=projected[a],q=projected[b]
        const depth=(p.z+q.z+2)/4
        const base=.13+depth*.24
        const highlighted=(a+b)%5===0
        return <motion.line key={a+"-"+b} data-neural-edge x1={p.x} y1={p.y} x2={q.x} y2={q.y} stroke="currentColor" strokeWidth={highlighted?1.45:.8} initial={false} animate={{opacity:live&&highlighted?[base,base,.95,base,base]:base}} transition={live&&highlighted?{duration:cycle,repeat:Infinity,times:[0,.32+(index%3)*.025,.46+(index%3)*.02,.61,1]}:{duration:0}}/>
      })}
      {projected.map((p,i)=><motion.circle key={i} data-neural-node cx={p.x} cy={p.y} r={1.6+(p.z+1)*.8} fill={i%5===0?"#eff7ff":"currentColor"} initial={false} animate={{opacity:live&&i%4===0?[.4,.4,1,.65,.4]:.48+(p.z+1)*.22}} transition={live&&i%4===0?{duration:cycle,repeat:Infinity,times:[0,.32,.48,.65,1]}:{duration:0}}/>)}
    </motion.g>
    <motion.circle r="10" fill="#d4e6ff" initial={false} animate={{opacity:live?[.06,.06,.42,.1,.06]:.16}} transition={live?{duration:cycle,repeat:Infinity,times:[0,.3,.46,.62,1]}:{duration:0}}/>
    <circle r="3.3" fill="#edf7ff"/>
  </g>
}
