"use client"
import { motion } from "framer-motion"
import { caseScenes } from "./caseScenes"
import { localizedStory } from "./projectStories-es"
import { localize, type Locale } from "@/lib/i18n"
import styles from "./CaseScene.module.css"

const spring={type:"spring",stiffness:120,damping:24} as const
export function CaseScene({slug,active,reduced,locale="en"}:{slug:string;active:number;reduced:boolean;locale?:Locale}){
 const t = (en:string,es:string)=>localize(locale,en,es)
 const original = caseScenes[slug]
 const story = localizedStory(slug,locale)
 const nodesEs:Record<string,string[]>={"mandalas-hostal":["Mandalas Pueblo","Mandalas Hideout","Reserva directa"],"nomada-fantasma":["Tours","Transporte","Lugares"],"guateraw-travel":["Buceo","Cultura","Traslados"],"not-your-money-laundry":["Lavandería","Recogida","WhatsApp"],"nativa-market":["Catálogo","Carrito","Resumen"],"open-narrative":["Borrador","Análisis","Texto mejorado"],"taylor-warner-digital":["Liderazgo de proyectos","Gestión de clientes","Apoyo a fundadores"],"taller-caos":["Intención","Material","Encargo"],"simbiosis":["Consultoría","Tecnología","Tu negocio"]}
 const scene=original && locale === "es" && story ? {...original,nodes:nodesEs[slug],labels:story.journey.map(step=>step[1]),sub:story.journey.map(step=>step[2])} : original
 if(!scene)return null
 const instant=reduced?{duration:0}:spring
 const shown=(index:number)=>index<=active?1:.62
 return <div className={styles.scene} data-case-scene={scene.type} data-scene-step={active}>
   <div className={styles.sceneCopy}><p>{t("Illustrative journey","Recorrido ilustrativo")}</p><h3>{scene.labels[active]}</h3><span>{scene.sub[active]}</span></div>
   <div className={styles.canvas}>
    <svg viewBox="0 0 360 300" role="img" aria-label={scene.labels[active]+". "+scene.nodes.join(", ")} className={styles.svg}>
      <defs><radialGradient id="case-orbit-glow"><stop stopColor="currentColor" stopOpacity=".24"/><stop offset="1" stopColor="currentColor" stopOpacity="0"/></radialGradient></defs>
      <circle cx="180" cy="150" r="139" fill="url(#case-orbit-glow)"/>
      {scene.type==="network"?<g>
        <defs>
          <radialGradient id="sym-node"><stop stopColor="#c9efd7" stopOpacity=".85"/><stop offset=".25" stopColor="#9fd0ae" stopOpacity=".32"/><stop offset="1" stopColor="#5a9c84" stopOpacity="0"/></radialGradient>
          <linearGradient id="sym-link"><stop stopColor="#a5d3ac"/><stop offset="1" stopColor="#86cacc"/></linearGradient>
        </defs>
        <g opacity=".32" fill="none" stroke="currentColor" strokeWidth=".6">
          {[47,69,94,123].map(r=><ellipse key={r} cx="180" cy="148" rx={r} ry={r*.74}/>)}
        </g>
        {Array.from({length:13},(_,i)=><motion.path key={i} d={`M 73 ${90+i*7} C 120 ${60+i*9} 117 ${219-i*8} 180 191 S 241 ${60+i*9} 287 ${90+i*7}`} fill="none" stroke="url(#sym-link)" strokeWidth=".9" initial={false} animate={{opacity:active===0?.14:active===1?.43:.8,pathLength:active===0?.45:active===1?.8:1}} transition={instant}/>)}
        {[[78,119],[282,119],[180,200]].map(([x,y],i)=><motion.g key={i} initial={false} animate={{opacity:i===2||active>0?1:.52}} transition={instant}>
          <circle cx={x} cy={y} r={i===2?48:39} fill="url(#sym-node)"/>
          <motion.circle cx={x} cy={y} r={i===2?23:18} fill="#102b22" stroke={i===1?"#86cacc":"#b5d8c5"} strokeWidth="1.3" animate={{r:i===2?active===2?29:23:active===1?24:18}} transition={instant}/>
          <circle cx={x} cy={y} r="4.5" fill={i===1?"#a1dde0":"#d2f4dd"}/>
          <text x={x} y={y+(i===2?51:44)} textAnchor="middle" className={styles.label}>{scene.nodes[i]}</text>
        </motion.g>)}
        <motion.path d="M78 119 Q100 174 180 200 Q260 174 282 119" fill="none" stroke="url(#sym-link)" strokeWidth="1.65" initial={false} animate={{pathLength:active===0?.05:active===1?.62:1,opacity:active===0?.22:1}} transition={instant}/>
        {Array.from({length:18},(_,i)=>{const x=37+(i*67)%287,y=40+(i*43)%207;return <motion.circle key={i} cx={x} cy={y} r={i%3===0?1.5:1} fill="currentColor" initial={false} animate={{opacity:active===0?.16:active===1?.3:.48}} transition={instant}/>})}
      </g>:scene.type==="stay"?<g>
        {[0,1].map(i=><motion.g key={i} animate={{opacity:active===0?1:active===1&&i===1?1:i===0?.38:.85,y:active===2?22:0}} transition={instant}><rect x={27+i*166} y="65" width="140" height="117" rx="9" className={styles.surface}/><path d={`M${46+i*166} 127 l51 -32 51 32 v32 h-102z`} fill="none" stroke="currentColor" strokeWidth="1.5"/><path d={`M${84+i*166} 159 v-24 h25 v24`} fill="none" stroke="currentColor"/><text x={97+i*166} y="199" textAnchor="middle" className={styles.label}>{scene.nodes[i]}</text></motion.g>)}
        <motion.g animate={{opacity:active===2?1:.25}} transition={instant}><path d="M263 218 Q263 244 180 244" fill="none" stroke="currentColor" strokeDasharray="3 4"/><rect x="105" y="238" width="150" height="40" rx="20" className={styles.surface}/><text x="180" y="262" textAnchor="middle" className={styles.label}>{t("Direct booking page","Reserva directa")}</text></motion.g>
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
        {scene.nodes.map((label,i)=><motion.g key={label} animate={{opacity:i===active?1:.68}} transition={instant}><circle cx={70+i*110} cy="255" r="4" fill="currentColor"/><text x={70+i*110} y="277" textAnchor="middle" className={styles.label}>{label}</text></motion.g>)}
      </g>:scene.type==="editor"?<g>
        <rect x="28" y="43" width="304" height="216" rx="12" className={styles.surface}/>
        <text x="49" y="71" className={styles.label}>{scene.nodes[active]}</text>
        {[0,1,2,3,4,5].map(i=><motion.rect key={i} x="49" y={94+i*18} height="6" rx="3" fill="currentColor" animate={{width:(active===2?[235,176,249,207,151,220]:[248,214,179,246,127,188])[i],opacity:active===1&&i%2===0?.85:.27}} transition={instant}/>)}
        <motion.rect x="43" y="110" width="260" height="59" rx="5" fill="none" stroke="currentColor" strokeDasharray="4 4" animate={{opacity:active===1?1:0}} transition={instant}/>
        <motion.g animate={{opacity:active===2?1:.35}} transition={instant}><rect x="205" y="218" width="107" height="24" rx="12" className={styles.surface}/><text x="258" y="234" textAnchor="middle" className={styles.label}>{t("Review draft","Revisar borrador")}</text></motion.g>
      </g>:scene.type==="store"?<g>
        <motion.g animate={{x:active===0?0:-14,opacity:active===2?.65:1}} transition={instant}>
          {[0,1,2].map(i=><g key={i}><rect x={24+i*63} y="76" width="56" height="80" rx="6" className={styles.surface}/><path d={`M${38+i*63} 123 v-23 h26 v23 z m6 -23 v-8 h14 v8`} fill="none" stroke="currentColor" strokeWidth="1.3"/><path d={`M${36+i*63} 141 h32`} stroke="currentColor" opacity=".7"/></g>)}
          <text x="114" y="180" textAnchor="middle" className={styles.label}>{t("Catalogue","Catálogo")}</text>
        </motion.g>
        <motion.path d="M202 116 C230 116 217 123 245 123" stroke="currentColor" fill="none" strokeWidth="1.7" strokeDasharray="4 4" animate={{opacity:active>0?1:.4,pathLength:active>0?1:.4}} transition={instant}/>
        <motion.g animate={{opacity:active>0?1:.6,scale:active===1?1.06:1}} transition={instant} style={{transformOrigin:"286px 119px"}}>
          <rect x="242" y="78" width="94" height="84" rx="8" className={styles.surface}/>
          <path d="M254 98 h8 l8 28 h42 l8 -20 h-54 M272 136 h2 m31 0 h2" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round"/>
          {active>0&&<circle cx="309" cy="98" r="6" fill="currentColor"/>}
          <text x="289" y="180" textAnchor="middle" className={styles.label}>{t("Cart","Carrito")}</text>
        </motion.g>
        <motion.g animate={{opacity:active===2?1:.55,y:active===2?-7:0}} transition={instant}><path d="M289 192 Q289 213 235 213" stroke="currentColor" strokeDasharray="3 5" fill="none"/><rect x="89" y="213" width="183" height="56" rx="8" className={styles.surface}/><path d="M105 228 h22 m-22 8 h48 m-48 8 h37" stroke="currentColor" opacity=".7"/><text x="197" y="244" textAnchor="middle" className={styles.label}>{t("Order summary","Resumen del pedido")}</text></motion.g>
      </g>:scene.type==="request"?<g>
        <motion.g animate={{opacity:active===0?1:.7}} transition={instant}><rect x="28" y="64" width="112" height="132" rx="10" className={styles.surface}/><path d="M57 111 Q57 89 84 89 Q111 89 111 111 L121 164 H47 Z M64 116 h40" fill="none" stroke="currentColor" strokeWidth="1.8"/><text x="84" y="183" textAnchor="middle" className={styles.label}>{t("Laundry service","Lavandería")}</text></motion.g>
        <motion.path d="M141 127 C172 127 160 127 189 127" fill="none" stroke="currentColor" strokeDasharray="4 4" animate={{opacity:active>0?1:.5,pathLength:active>0?1:.5}} transition={instant}/>
        <motion.g animate={{opacity:active>0?1:.65,y:active===1?-6:0}} transition={instant}><rect x="189" y="64" width="143" height="132" rx="10" className={styles.surface}/><path d="M212 100 Q212 86 225 86 Q238 86 238 100 Q238 108 225 122 Q212 108 212 100z" fill="none" stroke="currentColor" strokeWidth="1.4"/><circle cx="225" cy="99" r="4" fill="currentColor"/><path d="M250 93 h63 m-63 9 h46 m-99 37 h113 m-113 9 h81" stroke="currentColor" opacity=".65"/><text x="260" y="183" textAnchor="middle" className={styles.label}>{t("Pickup details","Datos de recogida")}</text></motion.g>
        <motion.g animate={{opacity:active===2?1:.6,y:active===2?-7:0}} transition={instant}><path d="M261 200 Q261 222 231 222" stroke="currentColor" strokeDasharray="3 4" fill="none"/><rect x="88" y="223" width="183" height="49" rx="10" className={styles.surface}/><path d="M104 236 h20 v15 h-12 l-6 5 v-5 h-2z" fill="none" stroke="currentColor"/><text x="195" y="253" textAnchor="middle" className={styles.label}>{t("WhatsApp summary","Resumen de WhatsApp")}</text></motion.g>
      </g>:<g>
        {scene.nodes.map((label,i)=><motion.g key={label} animate={{opacity:active===0?1:active===1&&i!==1?.65:1,y:active===1&&i===1?-5:0}} transition={instant}><rect x="32" y={47+i*64} width="156" height="47" rx="7" className={styles.surface}/><circle cx="48" cy={70+i*64} r="4" fill="currentColor"/><text x="60" y={74+i*64} className={styles.label}>{label}</text><motion.path d={`M188 ${70+i*64} C220 ${70+i*64} 211 135 246 135`} fill="none" stroke="currentColor" strokeWidth="1.4" animate={{opacity:active===2?.95:active===1&&i===1?.9:.28,pathLength:active===2?1:.75}} transition={instant}/></motion.g>)}
        <motion.g animate={{opacity:active===2?1:.65,scale:active===2?1.07:1}} transition={instant} style={{transformOrigin:"280px 135px"}}><circle cx="280" cy="135" r="39" className={styles.surface}/><path d="M261 124 h38 v24 h-38z m0 0 19 14 19 -14" stroke="currentColor" strokeWidth="1.5" fill="none"/><text x="280" y="191" textAnchor="middle" className={styles.label}>{t("Contact","Contacto")}</text></motion.g>
      </g>}
    </svg>
   </div>
 </div>
}
