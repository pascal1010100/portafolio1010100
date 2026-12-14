"use client"
import { motion } from "framer-motion"
import { caseScenes } from "./caseScenes"
import styles from "./CaseScene.module.css"

const positions=[[90,116],[270,116],[180,240]]
const spring={type:"spring",stiffness:120,damping:24} as const
export function CaseScene({slug,active,reduced}:{slug:string;active:number;reduced:boolean}){
 const scene=caseScenes[slug]
 if(!scene)return null
 const instant=reduced?{duration:0}:spring
 const shown=(index:number)=>index<=active?1:.32
 return <div className={styles.scene} data-case-scene={scene.type} data-scene-step={active}>
   <div className={styles.sceneCopy}><p>Illustrative journey</p><h3>{scene.labels[active]}</h3><span>{scene.sub[active]}</span></div>
   <div className={styles.canvas}>
    <svg viewBox="0 0 360 300" role="img" aria-label={scene.labels[active]+". "+scene.nodes.join(", ")} className={styles.svg}>
      <defs><radialGradient id="case-orbit-glow"><stop stopColor="currentColor" stopOpacity=".16"/><stop offset="1" stopColor="currentColor" stopOpacity="0"/></radialGradient></defs>
      <circle cx="180" cy="150" r="139" fill="url(#case-orbit-glow)"/>
      {scene.type==="network"?<g>
        {[0,1,2,3,4,5,6,7,8].map(i=><motion.path key={i} d={`M 34 ${63+i*12} C 104 ${15+i*20} 125 ${226-i*15} 180 150 S 256 ${44+i*18} 326 ${63+i*12}`} fill="none" stroke="currentColor" strokeWidth=".85" animate={{opacity:active===0?.18:active===1?.52:.78,pathLength:active===0?.55:1}} transition={instant}/>)}
        {positions.map(([x,y],i)=><motion.g key={i} animate={{opacity:active===0&&i<2?.4:1}} transition={instant}><circle cx={x} cy={y} r="5" fill="currentColor"/><circle cx={x} cy={y} r="15" stroke="currentColor" opacity=".45" fill="none"/><text x={x} y={y+30} textAnchor="middle" className={styles.label}>{scene.nodes[i]}</text></motion.g>)}
        <motion.circle cx="180" cy="150" r="9" fill="currentColor" animate={{scale:active===2?1.4:1}} transition={instant} style={{transformOrigin:"180px 150px"}}/>
      </g>:scene.type==="stay"?<g>
        {[0,1].map(i=><motion.g key={i} animate={{opacity:active===0?1:active===1&&i===1?1:i===0?.38:.85,y:active===2?22:0}} transition={instant}><rect x={27+i*166} y="65" width="140" height="117" rx="9" className={styles.surface}/><path d={`M${46+i*166} 127 l51 -32 51 32 v32 h-102z`} fill="none" stroke="currentColor" strokeWidth="1.5"/><path d={`M${84+i*166} 159 v-24 h25 v24`} fill="none" stroke="currentColor"/><text x={97+i*166} y="199" textAnchor="middle" className={styles.label}>{scene.nodes[i]}</text></motion.g>)}
        <motion.g animate={{opacity:active===2?1:.25}} transition={instant}><path d="M263 218 Q263 244 180 244" fill="none" stroke="currentColor" strokeDasharray="3 4"/><rect x="105" y="238" width="150" height="40" rx="20" className={styles.surface}/><text x="180" y="262" textAnchor="middle" className={styles.label}>Direct booking page</text></motion.g>
      </g>:scene.type==="map"||scene.type==="travel"?<g>
        <path d="M28 58 Q93 42 121 94 T224 90 T332 58 M28 155 Q95 130 144 190 T252 173 T332 151 M45 260 Q110 205 150 250 T300 242" fill="none" stroke="currentColor" opacity=".25"/>
        <path d="M87 107 Q177 75 263 130 T179 236" fill="none" stroke="currentColor" strokeDasharray="4 6" opacity=".25"/>
        <motion.path d="M87 107 Q177 75 263 130 T179 236" fill="none" stroke="currentColor" strokeWidth="2" initial={false} animate={{pathLength:(active+1)/3}} transition={instant}/>
        {[[87,107],[263,130],[179,236]].map(([x,y],i)=><motion.g key={i} animate={{opacity:shown(i)}} transition={instant}><circle cx={x} cy={y} r="15" fill="#0b141b" stroke="currentColor"/><circle cx={x} cy={y} r="4" fill="currentColor"/><text x={x} y={y+30} textAnchor="middle" className={styles.label}>{scene.nodes[i]}</text></motion.g>)}
      </g>:scene.type==="matter"?<g>
        <motion.g animate={{rotate:active*18,scale:1+active*.08}} transition={instant} style={{transformOrigin:"180px 141px"}}>
          {[0,1,2,3,4,5].map(i=><ellipse key={i} cx="180" cy="141" rx={47+i*10} ry={68-i*4} transform={`rotate(${i*30} 180 141)`} fill="none" stroke="currentColor" opacity={.18+i*.09}/>)}
          <path d="M180 87 222 119 208 169 153 180 137 122z" fill="#18211e" stroke="currentColor" strokeWidth="1.5"/><path d="M180 87 180 141 222 119 M180 141 208 169 M180 141 153 180 M180 141 137 122" fill="none" stroke="currentColor" opacity=".7"/>
        </motion.g>
        {scene.nodes.map((label,i)=><motion.g key={label} animate={{opacity:i===active?1:.35}} transition={instant}><circle cx={70+i*110} cy="255" r="4" fill="currentColor"/><text x={70+i*110} y="277" textAnchor="middle" className={styles.label}>{label}</text></motion.g>)}
      </g>:scene.type==="editor"?<g>
        <rect x="28" y="43" width="304" height="216" rx="12" className={styles.surface}/>
        <text x="49" y="71" className={styles.label}>{scene.nodes[active]}</text>
        {[0,1,2,3,4,5].map(i=><motion.rect key={i} x="49" y={94+i*18} height="6" rx="3" fill="currentColor" animate={{width:(active===2?[235,176,249,207,151,220]:[248,214,179,246,127,188])[i],opacity:active===1&&i%2===0?.85:.27}} transition={instant}/>)}
        <motion.rect x="43" y="110" width="260" height="59" rx="5" fill="none" stroke="currentColor" strokeDasharray="4 4" animate={{opacity:active===1?1:0}} transition={instant}/>
        <motion.g animate={{opacity:active===2?1:.35}} transition={instant}><rect x="205" y="218" width="107" height="24" rx="12" className={styles.surface}/><text x="258" y="234" textAnchor="middle" className={styles.label}>Review draft</text></motion.g>
      </g>:<g>
        {scene.nodes.map((label,i)=><motion.g key={label} animate={{opacity:shown(i),y:i===active?-5:0}} transition={instant}><rect x="35" y={43+i*73} width="290" height="54" rx="9" className={styles.surface}/><circle cx="60" cy={70+i*73} r="10" fill="none" stroke="currentColor"/>{i<=active&&<path d={`M55 ${70+i*73} l4 4 7 -8`} stroke="currentColor" strokeWidth="1.4" fill="none"/>}<text x="81" y={74+i*73} className={styles.label}>{label}</text><path d={`M294 ${70+i*73} h12`} stroke="currentColor"/></motion.g>)}
      </g>}
    </svg>
   </div>
 </div>
}
