"use client";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { useContinuumExperience } from "./ContinuumExperience";
import styles from "./ContinuumHome.module.css";
import { serviceThemes } from "./serviceThemes";
import type { CSSProperties } from "react";

const fragment = `precision highp float;
uniform vec2 res;
uniform float t,amp,iri;
uniform float rippleTime;
uniform vec4 ripples[12];
// Screen-space wave normals keep the disturbance exactly beneath the pointer,
// including when object-cover crops the rendered surface on wide screens.
vec2 localWake(){
vec2 slope=vec2(0.);
for(int i=0;i<12;i++){
float age=rippleTime-ripples[i].z;
if(ripples[i].w<=0.||age<0.||age>1.6)continue;
vec2 delta=(gl_FragCoord.xy/res-ripples[i].xy)*vec2(res.x/res.y,1.);
float radius=length(delta);
float front=radius-age*.10;
float phase=front*65.;
float envelope=exp(-front*front*650.-age*2.8)*(1.-smoothstep(.15,.24,radius));
float gradient=(65.*cos(phase)-1300.*front*sin(phase))*envelope;
slope+=delta/max(radius,.012)*gradient*.007*ripples[i].w;
}
return slope;
}
float water(vec2 p){
vec2 q=p;
q.x+=.65*sin(p.y*.64+t*.28);
q.y+=.38*cos(p.x*.83-t*.2);
return amp*(.54*sin(q.x*1.32+q.y*.52-t*.68)+.35*sin(q.y*1.17-q.x*.31+t*.42)+.095*sin(q.x*2.4+q.y*.81-t*.52)+.015*sin(q.x*4.7-q.y*3.2+t*.35));
}
// Analytic gradient of the same warped height field; no finite-difference samples.
vec3 waterGradient(vec2 p){
float ax=p.y*.64+t*.28;
float ay=p.x*.83-t*.2;
vec2 q=p+vec2(.65*sin(ax),.38*cos(ay));
vec4 phase=vec4(q.x*1.32+q.y*.52-t*.68,q.y*1.17-q.x*.31+t*.42,q.x*2.4+q.y*.81-t*.52,q.x*4.7-q.y*3.2+t*.35);
vec4 weights=vec4(.54,.35,.095,.015);
vec4 slopes=weights*cos(phase);
float dx=dot(slopes,vec4(1.32,-.31,2.4,4.7));
float dz=dot(slopes,vec4(.52,1.17,.81,-3.2));
return amp*vec3(dot(weights,sin(phase)),dx-dz*.38*.83*sin(ay),dz+dx*.65*.64*cos(ax));
}
vec3 studio(vec3 r){
vec3 c=vec3(.006,.012,.023);
float a=r.y+.38*r.x-.12;
float b=r.y-.55*r.x+.3;
float k=r.x+.72;
c+=vec3(1.3,1.42,1.6)*exp(-a*a*90.);
c+=vec3(.85,.94,1.1)*exp(-b*b*32.)*.8;
c+=vec3(.3,.46,.67)*exp(-k*k*18.)*.65;
float l=r.y+.22*r.x-.45;
c+=vec3(1.5,1.5,1.6)*exp(-l*l*260.)*.6;
return c;
}
void main(){
vec2 p=(gl_FragCoord.xy/res-.5)*vec2(res.x/res.y,1.);
vec3 ro=vec3(.5,2.7,-5.8);
vec3 rd=normalize(vec3(p.x*.92,-.49+p.y*.72,1.));
float lo=max(0.,(ro.y-amp-.001)/(-rd.y));
float end=(ro.y+amp+.001)/(-rd.y);
float start=lo,hi=lo;
bool hit=false;
for(int j=1;j<=80;j++){
float s=mix(start,end,float(j)/80.);
vec3 x=ro+rd*s;
if(x.y<=water(x.xz)){hi=s;hit=true;break;}
lo=s;
}
vec3 col=vec3(.008,.013,.025);
if(hit){
for(int j=0;j<9;j++){
float m=(lo+hi)*.5;
vec3 x=ro+rd*m;
if(x.y>water(x.xz))lo=m;else hi=m;
}
vec2 q=(ro+rd*hi).xz;
vec3 surface=waterGradient(q);
vec2 wake=localWake();
vec3 n=normalize(vec3(-surface.y+wake.x,1.,-surface.z+wake.y));
vec3 r=reflect(rd,n);
float f=clamp(dot(n,-rd),0.,1.);
float fres=pow(1.-f,4.);
vec3 tint=.75+.25*cos(5.8*f+1.5*r.x+.3*surface.x+vec3(.1,2.1,4.3));
col=studio(r)*mix(vec3(1.),tint*1.4,iri);
col=mix(vec3(.025,.045,.075)*(1.+fres),col,.9025);
col+=vec3(.04,.065,.1)*fres;
col=mix(col,vec3(.008,.013,.025),smoothstep(11.,27.,hi));
}
float veil=smoothstep(-.85,.25,p.x+.22-p.y*.48);
col=mix(vec3(.004,.009,.016),col,.24+.76*veil);
col*=1.-.42*smoothstep(.25,1.05,length(p*vec2(.8,1.)));
col=clamp((col*(2.51*col+.03))/(col*(2.43*col+.59)+.14),0.,1.);
gl_FragColor=vec4(pow(col,vec3(.4545)),1.);
}
`;

export default function ContinuumRenderer(){
 const canvas=useRef<HTMLCanvasElement>(null);
 const params=useRef({motion:22,depth:55,color:72});
 const {playing,reduced,toggle,activeService,setActiveService}=useContinuumExperience();
 const [previewService,setPreviewService]=useState<number|null>(null);
 const accent=serviceThemes[previewService??activeService].color;
 const motion=playing?22:0;
 const disturb=useRef<(x:number,y:number)=>void>(()=>{});
 const [error,setError]=useState("");
 const [ready,setReady]=useState(false);
 const wake=useRef<()=>void>(()=>{});
 useEffect(()=>{params.current={motion,depth:55,color:72};wake.current();},[motion]);
 useEffect(()=>{
 let cleanup: (()=>void)|undefined;
 let cancelled=false;
 let secondFrame=0;
 const firstFrame=requestAnimationFrame(()=>{
 secondFrame=requestAnimationFrame(()=>{
 if(cancelled)return;
 cleanup=initialize();
 });
 });
 function initialize(){
 const c=canvas.current;
 if(!c)return;
 const gl=c.getContext("webgl",{alpha:false});
 if(!gl){setError("WebGL no disponible");return;}
 let raf=0;
 let visible=false;
 let disposed=false;
 let sync=()=>{};
 let resizeObserver:ResizeObserver|undefined;
 const observer=new IntersectionObserver(([entry])=>{visible=entry.isIntersecting;sync();});
 observer.observe(c);
 const preference=window.matchMedia("(prefers-reduced-motion: reduce)");
 const onPreference=(event:MediaQueryListEvent)=>{if(event.matches){params.current.motion=0;sync();}};
 preference.addEventListener("change",onPreference);
 const onVisibility=()=>sync();
 document.addEventListener("visibilitychange",onVisibility);
 const shaders:WebGLShader[]=[];
 let program:WebGLProgram|null=null;
 let buffer:WebGLBuffer|null=null;
 const onContextLost=()=>{cleanup();setReady(false);setError("WebGL context lost");};
 const cleanup=()=>{
 if(disposed)return;
 disposed=true;
 c.removeEventListener("webglcontextlost",onContextLost);
 cancelAnimationFrame(raf);
 wake.current=()=>{};
 disturb.current=()=>{};
 document.removeEventListener("visibilitychange",onVisibility);
 preference.removeEventListener("change",onPreference);
 observer.disconnect();
 resizeObserver?.disconnect();
 if(buffer)gl.deleteBuffer(buffer);
 if(program)gl.deleteProgram(program);
 shaders.forEach(s=>gl.deleteShader(s));
 };
 c.addEventListener("webglcontextlost",onContextLost);
 try{
 const shader=(type:number,src:string)=>{
 const s=gl.createShader(type);
 if(!s)throw Error("Shader allocation failed");
 shaders.push(s);
 gl.shaderSource(s,src);gl.compileShader(s);
 if(!gl.getShaderParameter(s,gl.COMPILE_STATUS))throw Error(gl.getShaderInfoLog(s)||"Shader compilation failed");
 return s;
 };
 const pr=gl.createProgram();
 if(!pr)throw Error("Program allocation failed");
 program=pr;
 gl.attachShader(pr,shader(gl.VERTEX_SHADER,"attribute vec2 p;void main(){gl_Position=vec4(p,0.,1.);}"));
 gl.attachShader(pr,shader(gl.FRAGMENT_SHADER,fragment));gl.linkProgram(pr);
 if(!gl.getProgramParameter(pr,gl.LINK_STATUS))throw Error(gl.getProgramInfoLog(pr)||"Program link failed");
 gl.useProgram(pr);
 buffer=gl.createBuffer();
 gl.bindBuffer(gl.ARRAY_BUFFER,buffer);
 gl.bufferData(gl.ARRAY_BUFFER,new Float32Array([-1,-1,1,-1,-1,1,1,1]),gl.STATIC_DRAW);
 const p=gl.getAttribLocation(pr,"p");gl.enableVertexAttribArray(p);gl.vertexAttribPointer(p,2,gl.FLOAT,false,0,0);
 const u={res:gl.getUniformLocation(pr,"res"),t:gl.getUniformLocation(pr,"t"),amp:gl.getUniformLocation(pr,"amp"),iri:gl.getUniformLocation(pr,"iri"),rippleTime:gl.getUniformLocation(pr,"rippleTime"),ripples:gl.getUniformLocation(pr,"ripples[0]")};
 gl.viewport(0,0,c.width,c.height);gl.uniform2f(u.res,c.width,c.height);
 let t=0,last=0,lastDraw=0;
 let rippleClock=0,rippleIndex=0,lastDisturbance=-1;
 let previousPointer:{x:number;y:number}|null=null;
 const rippleData=new Float32Array(12*4);
 // Sample a short trail; a stationary cursor never emits new waves.
 disturb.current=(clientX,clientY)=>{
 if(!params.current.motion||preference.matches||!visible||document.hidden)return;
 const rect=c.getBoundingClientRect();
 if(!rect.width||!rect.height)return;
 if(previousPointer&&Math.hypot(clientX-previousPointer.x,clientY-previousPointer.y)<7)return;
 if(rippleClock-lastDisturbance<.035)return;
 const scale=Math.max(rect.width/c.width,rect.height/c.height);
 const [objectX,objectY]=getComputedStyle(c).objectPosition.split(" ").map(value=>parseFloat(value)/100);
 const x=(clientX-rect.left-(rect.width-c.width*scale)*objectX)/(c.width*scale);
 const y=1-(clientY-rect.top-(rect.height-c.height*scale)*objectY)/(c.height*scale);
 rippleData.set([x,y,rippleClock,.65],rippleIndex*4);
 rippleIndex=(rippleIndex+1)%12;
 previousPointer={x:clientX,y:clientY};lastDisturbance=rippleClock;
 };
 let hasPresented=false;
 let previousDepth=-1,previousColor=-1;
 // Preserve detail before trading resolution for speed. The final tier makes
 // only a small reduction, rather than stretching a 480px surface across a hero.
 const tiers=[{fps:30,scale:1},{fps:24,scale:1},{fps:20,scale:.9}] as const;
 let quality=0,windowStart=0,drawCount=0;
 let needsDraw=false;
 function resize(){
 if(disposed)return;
 const rect=c!.getBoundingClientRect();
 if(!rect.width||!rect.height)return;
 // Keep the original 8:5 camera framing and object-cover crop. Size the source
 // from its displayed footprint, with a bounded Retina and total pixel budget.
 const aspect=1.6;
 const sourceHeight=Math.max(rect.height,rect.width/aspect);
 const budget=rect.width<768?900000:1600000;
 const ratio=Math.min(devicePixelRatio||1,1.25,Math.sqrt(budget/(aspect*sourceHeight*sourceHeight)));
 const height=Math.max(1,Math.round(sourceHeight*ratio*tiers[quality].scale));
 const width=Math.round(height*aspect);
 if(c!.width===width&&c!.height===height)return;
 c!.width=width;c!.height=height;
 gl!.viewport(0,0,width,height);
 gl!.uniform2f(u.res,width,height);
 needsDraw=true;
 }
 resizeObserver=new ResizeObserver(()=>{
 resize();
 // A paused surface still needs one fresh frame after a layout change.
 if(needsDraw&&!disposed&&visible&&!document.hidden&&!raf){last=0;raf=requestAnimationFrame(frame);}
 });
 resizeObserver.observe(c);
 resize();
 function resetSample(){windowStart=0;drawCount=0;}
 function adapt(now:number){
 if(!windowStart){windowStart=now;drawCount=0;return;}
 drawCount++;
 const elapsed=now-windowStart;
 if(elapsed<3000)return;
 const fps=drawCount*1000/elapsed;
 resetSample();
 if(fps>=tiers[quality].fps*.8||quality>=tiers.length-1)return;
 quality++;
 resize();
 }

 if(window.matchMedia("(prefers-reduced-motion: reduce)").matches){params.current.motion=0;}
 function frame(now:number){
 raf=0;
 if(disposed||!visible||document.hidden)return;
 const v=params.current;
 const dt=last?Math.min(.08,(now-last)/1000):0;
 last=now;
 t+=dt*v.motion/100*2;
 if(v.motion>0)rippleClock+=dt;
 const changed=v.depth!==previousDepth||v.color!==previousColor;
 if(!lastDraw||needsDraw||changed||(v.motion>0&&now-lastDraw>=1000/tiers[quality].fps-1)){
 if(v.motion>0)adapt(now);
 needsDraw=false;
 lastDraw=now;
 previousDepth=v.depth;previousColor=v.color;
 gl!.uniform1f(u.t,t);gl!.uniform1f(u.amp,v.depth/100);gl!.uniform1f(u.iri,v.color/100);
 gl!.uniform1f(u.rippleTime,rippleClock);gl!.uniform4fv(u.ripples,rippleData);
 gl!.drawArrays(gl!.TRIANGLE_STRIP,0,4);
 if(!hasPresented){hasPresented=true;setReady(true);}
 }
 if(v.motion>0)raf=requestAnimationFrame(frame);
 else last=0;
 }
 sync=()=>{
 if(disposed)return;
 if(!visible||document.hidden||(!params.current.motion&&lastDraw&&!needsDraw)){
 cancelAnimationFrame(raf);raf=0;last=0;resetSample();
 return;
 }
 if(!raf){last=0;raf=requestAnimationFrame(frame);}
 };
 wake.current=sync;
 sync();
 }catch(e){cleanup();setError(e instanceof Error?e.message:"Renderizador no compatible");}
 return cleanup;
 }
 return ()=>{
 cancelled=true;
 cancelAnimationFrame(firstFrame);
 cancelAnimationFrame(secondFrame);
 cleanup?.();
 };
 },[]);
 return (
 <div data-continuum-hero style={{"--hero-service-accent":accent} as CSSProperties} className={`${styles.heroScene} relative isolate flex min-h-[100svh] flex-col overflow-hidden text-[#edf4f7]`}
 onPointerMove={event=>{if(playing&&event.pointerType==="mouse")disturb.current(event.clientX,event.clientY);}}>
 <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-30 bg-[#030609]" style={{backgroundImage:"radial-gradient(ellipse at 85% 62%, #263d50 0%, transparent 48%), radial-gradient(ellipse at 72% 30%, #36334b 0%, transparent 42%), linear-gradient(125deg, #030609 35%, #13232e 68%, #080e18 100%)"}}/>
 <canvas ref={canvas} width={960} height={600} aria-hidden="true" className="pointer-events-none absolute inset-0 -z-20 h-full w-full object-cover object-[65%_center] sm:object-center" style={{visibility:error||!ready?"hidden":"visible"}}/>
 <div aria-hidden="true" className={styles.heroServiceLight}/>
 <div aria-hidden="true" className={`${styles.heroReadability} pointer-events-none absolute inset-0 -z-10`}/>
 <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10 bg-gradient-to-t from-[#0a141d] via-transparent to-transparent"/>
 <section id="main-content" tabIndex={-1} className="mx-auto flex w-[88%] max-w-[1440px] flex-1 flex-col items-start justify-center py-20 sm:py-28">
 <p className="mb-6 text-[10px] tracking-[.24em] text-[#8ecedc]">INDEPENDENT DIGITAL STUDIO</p>
 <h1 className="max-w-[13ch] text-[clamp(2.75rem,6.5vw,6.5rem)] font-medium leading-[1.04] tracking-[-.055em]">Technology that works for your business<span className="text-[#8ecedc]">.</span></h1>
 <p className="mb-8 mt-6 max-w-[38ch] text-sm leading-relaxed text-[#b1c1ca] sm:text-base">{serviceThemes.map((service,index)=><span key={service.tab}><Link href="#services" data-hero-service={service.tab} className={styles.heroServiceLink} style={{"--service-link-accent":service.color} as CSSProperties} onPointerEnter={event=>{if(event.pointerType==="mouse")setPreviewService(index)}} onPointerLeave={()=>setPreviewService(null)} onFocus={()=>setPreviewService(index)} onBlur={()=>setPreviewService(null)} onClick={event=>{if(!event.metaKey&&!event.ctrlKey&&!event.shiftKey&&!event.altKey){setActiveService(index);setPreviewService(null)}}}>{service.hero}</Link>{index===0||index===1?", ":index===2?" and ":". "}</span>)}Built to help your business grow and make everyday work easier.</p>
 <div className="flex flex-wrap items-center gap-3 sm:gap-5">
 <Link href="#selected-work" data-continuum-action="primary" className="inline-flex min-h-12 items-center gap-5 px-6 py-3 text-sm">Explore projects <span aria-hidden="true" data-continuum-icon>↗</span></Link>
 <Link href="#contact" data-continuum-action="secondary" className="inline-flex min-h-12 items-center gap-3 px-5 py-3 text-sm">Let&apos;s talk <span aria-hidden="true" data-continuum-icon>↗</span></Link>
 </div>
 </section>
 <footer className="mx-auto flex w-[88%] max-w-[1440px] flex-wrap items-center justify-between gap-4 border-t border-white/15 py-5 text-[9px] tracking-[.15em] text-[#a0b5bf]">
 <Link href="#expertise" data-continuum-action="quiet" className="inline-flex min-h-11 items-center gap-3 hover:text-white focus-visible:outline focus-visible:outline-2">SCROLL TO EXPLORE <span aria-hidden="true" data-continuum-icon>↓</span></Link><span>GUATEMALA / WORLDWIDE</span>
 <button type="button" data-continuum-action="quiet" disabled={reduced} className="min-h-11 w-[112px] shrink-0 px-2 text-[#c5dce4] focus-visible:outline focus-visible:outline-2" onClick={toggle}>{motion===0?"Play motion":"Pause motion"}</button>
 </footer>
 </div>
 );
}
