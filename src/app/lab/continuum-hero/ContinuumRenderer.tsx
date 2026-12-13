"use client";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";

const fragment = `precision highp float;
uniform vec2 res;
uniform float t,amp,iri;
// xy: focal position, z: interaction strength, w: exit progress.
uniform vec4 gesture;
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
vec2 delta=p-gesture.xy*vec2(res.x/res.y,1.);
float field=exp(-dot(delta,delta)*5.0)*gesture.z;
vec2 bend=delta*field*.16;
vec3 rd=normalize(vec3(p.x*.92+bend.x,-.49+p.y*.72+bend.y-gesture.w*.10,1.));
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
vec3 n=normalize(vec3(-surface.y,1.,-surface.z));
vec3 r=reflect(rd,n);
float f=clamp(dot(n,-rd),0.,1.);
float fres=pow(1.-f,4.);
vec3 tint=.75+.25*cos(5.8*f+1.5*r.x+.3*surface.x+vec3(.1,2.1,4.3));
col=studio(r)*mix(vec3(1.),tint*1.4,iri);
col=mix(vec3(.025,.045,.075)*(1.+fres),col,.9025);
col+=vec3(.04,.065,.1)*fres;
col+=vec3(.06,.09,.12)*field*fres;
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
 const surface=useRef<HTMLDivElement>(null);
 const params=useRef({motion:22,depth:55,color:72});
 const [motion,setMotion]=useState(22);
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
 const hero=surface.current;
 if(!c||!hero)return;
 const gl=c.getContext("webgl",{alpha:false});
 if(!gl){setError("WebGL no disponible");return;}
 let raf=0;
 let visible=false;
 let disposed=false;
 const target={x:0,y:0,strength:0,scroll:0};
 const current={...target};
 const clamp=(n:number,min:number,max:number)=>Math.min(max,Math.max(min,n));
 // Native passive listeners keep the visual independent of React renders and touch scrolling.
 const onPointer=(event:PointerEvent)=>{
 if(event.pointerType==="touch"&&event.type==="pointermove")return;
 if(!params.current.motion)return;
 const bounds=c.getBoundingClientRect();
 target.x=clamp((event.clientX-bounds.left)/Math.max(1,bounds.width)-.5,-.5,.5);
 target.y=clamp(.5-(event.clientY-bounds.top)/Math.max(1,bounds.height),-.5,.5);
 target.strength=event.pointerType==="touch"?.75:1;
 };
 const resetPointer=()=>{target.strength=0;};
 const onScroll=()=>{
 const bounds=hero.getBoundingClientRect();
 target.scroll=clamp(-bounds.top/Math.max(1,bounds.height),0,1);
 };
 hero.addEventListener("pointermove",onPointer,{passive:true});
 hero.addEventListener("pointerdown",onPointer,{passive:true});
 hero.addEventListener("pointerleave",resetPointer);
 hero.addEventListener("pointercancel",resetPointer);
 const onPointerUp=(event:PointerEvent)=>{if(event.pointerType!=="mouse")resetPointer();};
 hero.addEventListener("pointerup",onPointerUp);
 window.addEventListener("scroll",onScroll,{passive:true});
 onScroll();
 let sync=()=>{};
 const observer=new IntersectionObserver(([entry])=>{visible=entry.isIntersecting;sync();});
 observer.observe(c);
 const preference=window.matchMedia("(prefers-reduced-motion: reduce)");
 const onPreference=(event:MediaQueryListEvent)=>{if(event.matches){params.current.motion=0;setMotion(0);sync();}};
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
 hero.removeEventListener("pointermove",onPointer);
 hero.removeEventListener("pointerdown",onPointer);
 hero.removeEventListener("pointerleave",resetPointer);
 hero.removeEventListener("pointercancel",resetPointer);
 hero.removeEventListener("pointerup",onPointerUp);
 window.removeEventListener("scroll",onScroll);
 cancelAnimationFrame(raf);
 wake.current=()=>{};
 document.removeEventListener("visibilitychange",onVisibility);
 preference.removeEventListener("change",onPreference);
 observer.disconnect();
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
 const u={res:gl.getUniformLocation(pr,"res"),t:gl.getUniformLocation(pr,"t"),amp:gl.getUniformLocation(pr,"amp"),iri:gl.getUniformLocation(pr,"iri"),gesture:gl.getUniformLocation(pr,"gesture")};
 gl.viewport(0,0,c.width,c.height);gl.uniform2f(u.res,c.width,c.height);
 let t=0,last=0,lastDraw=0;
 let hasPresented=false;
 let previousDepth=-1,previousColor=-1;
 const frameInterval=1000/30;
 const resolutions=[[960,600],[768,480],[640,400],[480,300]] as const;
 let quality=0,windowStart=0,drawCount=0;
 function resetSample(){windowStart=0;drawCount=0;}
 function adapt(now:number){
 if(!windowStart){windowStart=now;drawCount=0;return;}
 drawCount++;
 const elapsed=now-windowStart;
 if(elapsed<3000)return;
 const fps=drawCount*1000/elapsed;
 resetSample();
 if(fps>=24||quality>=resolutions.length-1)return;
 quality++;
 const [width,height]=resolutions[quality];
 c!.width=width;c!.height=height;
 gl!.viewport(0,0,width,height);
 gl!.uniform2f(u.res,width,height);
 }

 if(window.matchMedia("(prefers-reduced-motion: reduce)").matches){params.current.motion=0;setMotion(0);}
 function frame(now:number){
 raf=0;
 if(disposed||!visible||document.hidden)return;
 const v=params.current;
 const dt=last?Math.min(.08,(now-last)/1000):0;
 last=now;
 t+=dt*v.motion/100*2;
 if(v.motion>0){
 const smoothing=1-Math.exp(-dt*5);
 current.x+=(target.x-current.x)*smoothing;
 current.y+=(target.y-current.y)*smoothing;
 current.strength+=(target.strength-current.strength)*smoothing;
 current.scroll+=(target.scroll-current.scroll)*smoothing;
 }
 const changed=v.depth!==previousDepth||v.color!==previousColor;
 if(!lastDraw||changed||(v.motion>0&&now-lastDraw>=frameInterval-1)){
 if(v.motion>0)adapt(now);
 lastDraw=now;
 previousDepth=v.depth;previousColor=v.color;
 gl!.uniform1f(u.t,t);gl!.uniform1f(u.amp,v.depth/100);gl!.uniform1f(u.iri,v.color/100);
 gl!.uniform4f(u.gesture,current.x,current.y,current.strength,current.scroll);
 gl!.drawArrays(gl!.TRIANGLE_STRIP,0,4);
 if(!hasPresented){hasPresented=true;setReady(true);}
 }
 if(v.motion>0)raf=requestAnimationFrame(frame);
 else last=0;
 }
 sync=()=>{
 if(disposed)return;
 if(!visible||document.hidden||(!params.current.motion&&lastDraw)){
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
 <div ref={surface} data-continuum-surface className="relative isolate flex min-h-[100svh] flex-col overflow-hidden bg-[#030609] text-[#edf4f7]">
 <div aria-hidden="true" className="pointer-events-none absolute inset-x-0 bottom-0 top-[42%] -z-30 bg-[#030609] sm:top-0" style={{backgroundImage:"radial-gradient(ellipse at 85% 62%, #263d50 0%, transparent 48%), radial-gradient(ellipse at 72% 30%, #36334b 0%, transparent 42%), linear-gradient(125deg, #030609 35%, #13232e 68%, #080e18 100%)"}}/>
 <canvas ref={canvas} width={960} height={600} aria-hidden="true" className="pointer-events-none absolute inset-x-0 bottom-0 -z-20 h-[49%] w-full object-cover object-[76%_center] sm:inset-0 sm:h-full sm:object-center" style={{visibility:error||!ready?"hidden":"visible"}}/>
 <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10 bg-[linear-gradient(180deg,#030609_0%,#030609_37%,rgba(3,6,9,.72)_49%,transparent_72%)] sm:bg-[linear-gradient(90deg,rgba(3,6,9,.94),rgba(3,6,9,.65)_36%,rgba(3,6,9,.03)_100%)]"/>
 <div aria-hidden="true" className="pointer-events-none absolute inset-x-0 bottom-0 -z-10 h-[16%] bg-gradient-to-t from-[#0a1119] to-transparent sm:inset-0 sm:h-full sm:via-transparent"/>
 <header className="mx-auto flex w-[88%] max-w-[1440px] items-center justify-between gap-4 border-b border-white/10 py-3 sm:py-7">
 <Link href="#top" aria-label="pascal.dev" className="inline-flex min-h-11 shrink-0 items-center text-lg font-semibold tracking-[.12em] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4">pascal<span className="text-[#8ecedc]">.</span>dev</Link>
 <nav aria-label="Main navigation" className="flex items-center gap-3 text-xs text-[#bacbd4] sm:gap-8 sm:text-sm"><Link href="#selected-work" className="inline-flex min-h-11 items-center py-3 transition-colors hover:text-white focus-visible:outline focus-visible:outline-2">Work</Link><Link href="#expertise" className="hidden min-h-11 items-center transition-colors hover:text-white focus-visible:outline focus-visible:outline-2 sm:inline-flex">Services</Link><Link href="#contact" className="inline-flex min-h-11 items-center gap-2 border-b border-[#8ecedc]/50 py-2 text-[#edf4f7] hover:border-[#8ecedc] focus-visible:outline focus-visible:outline-2">Contact <span aria-hidden="true">↗</span></Link></nav>
 </header>
 <section id="main-content" tabIndex={-1} className="mx-auto flex w-[88%] max-w-[1440px] flex-1 flex-col items-start justify-start pb-[clamp(7rem,24svh,16rem)] pt-9 sm:justify-center sm:py-20">
 <p className="mb-4 text-[10px] tracking-[.18em] text-[#8ecedc] sm:mb-6">WEB DESIGN & DEVELOPMENT</p>
 <h1 className="max-w-[15ch] text-[clamp(2.15rem,5.8vw,5.8rem)] font-medium leading-[1.04] tracking-[-.055em]">Websites and digital tools for your business<span className="text-[#8ecedc]">.</span></h1>
 <p className="mb-5 mt-4 max-w-[36ch] text-sm leading-relaxed text-[#c3d1d8] sm:mb-8 sm:mt-6 sm:text-base">Get more from your website, sell online, or make everyday work simpler. We design and build the right tools for you.</p>
 <div className="flex flex-wrap items-center gap-3 sm:gap-5">
 <Link href="#contact" className="inline-flex min-h-12 items-center gap-4 rounded-sm bg-[#edf4f7] px-5 py-3 text-sm font-medium text-[#030609] transition-colors hover:bg-[#c5e8ee] focus-visible:outline focus-visible:outline-2">Tell us your idea <span aria-hidden="true">↗</span></Link>
 <Link href="#selected-work" className="inline-flex min-h-12 items-center gap-3 px-2 py-3 text-sm text-[#edf4f7] hover:text-[#8ecedc] focus-visible:outline focus-visible:outline-2">Explore selected work <span aria-hidden="true">↓</span></Link>
 </div>
 </section>
 <footer className="mx-auto flex w-[88%] max-w-[1440px] flex-wrap items-center justify-between gap-2 border-t border-white/15 py-2 text-[9px] sm:gap-4 sm:py-5 tracking-[.15em] text-[#a0b5bf]">
 <Link href="#expertise" className="inline-flex min-h-11 items-center gap-3 hover:text-white focus-visible:outline focus-visible:outline-2">HOW WE CAN HELP <span aria-hidden="true">↓</span></Link><span className="hidden sm:inline">GUATEMALA / WORLDWIDE</span>
 <button type="button" disabled={!ready||!!error} aria-hidden={!ready||!!error} className="min-h-11 w-[112px] shrink-0 px-2 text-[#c5dce4] focus-visible:outline focus-visible:outline-2" style={{visibility:ready&&!error?"visible":"hidden"}} onClick={()=>setMotion(motion===0?22:0)}>{motion===0?"Play motion":"Pause motion"}</button>
 </footer>
 </div>
 );
}
