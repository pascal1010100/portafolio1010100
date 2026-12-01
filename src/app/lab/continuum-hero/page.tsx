"use client";
import Link from "next/link";
import Image from "next/image";
import { projects } from "@/data/projects";
import mandalas from "../../../../public/images/mandalas.png";
import nativa from "../../../../public/images/nativa-market.png";
import narrative from "../../../../public/images/opennarrative.png";
const selection = [{slug:"mandalas-hostal",image:mandalas},{slug:"nativa-market",image:nativa},{slug:"open-narrative",image:narrative}];
import { useEffect, useRef, useState } from "react";

const fragment = `precision highp float;
uniform vec2 res;
uniform float t,amp,iri;
float water(vec2 p){
vec2 q=p;
q.x+=.65*sin(p.y*.64+t*.28);
q.y+=.38*cos(p.x*.83-t*.2);
return amp*(.54*sin(q.x*1.32+q.y*.52-t*.68)+.35*sin(q.y*1.17-q.x*.31+t*.42)+.095*sin(q.x*2.4+q.y*.81-t*.52)+.015*sin(q.x*4.7-q.y*3.2+t*.35));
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
float e=.006;
vec3 n=normalize(vec3(water(q-vec2(e,0.))-water(q+vec2(e,0.)),2.*e,water(q-vec2(0.,e))-water(q+vec2(0.,e))));
vec3 r=reflect(rd,n);
float f=clamp(dot(n,-rd),0.,1.);
float fres=pow(1.-f,4.);
vec3 tint=.75+.25*cos(5.8*f+1.5*r.x+.3*water(q)+vec3(.1,2.1,4.3));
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

export default function ContinuumHero(){
 const canvas=useRef<HTMLCanvasElement>(null);
 const params=useRef({motion:22,depth:55,color:72});
 const [motion,setMotion]=useState(22);
 const [error,setError]=useState("");
 useEffect(()=>{params.current={motion,depth:55,color:72};},[motion]);
 useEffect(()=>{
 const c=canvas.current;
 if(!c)return;
 const gl=c.getContext("webgl",{alpha:false});
 if(!gl){setError("WebGL no disponible");return;}
 let raf=0;
 let visible=true;
 const observer=new IntersectionObserver(([entry])=>{visible=entry.isIntersecting;});
 observer.observe(c);
 const shaders:WebGLShader[]=[];
 let program:WebGLProgram|null=null;
 let buffer:WebGLBuffer|null=null;
 const cleanup=()=>{
 cancelAnimationFrame(raf);
 observer.disconnect();
 if(buffer)gl.deleteBuffer(buffer);
 if(program)gl.deleteProgram(program);
 shaders.forEach(s=>gl.deleteShader(s));
 };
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
 const u={res:gl.getUniformLocation(pr,"res"),t:gl.getUniformLocation(pr,"t"),amp:gl.getUniformLocation(pr,"amp"),iri:gl.getUniformLocation(pr,"iri")};
 gl.viewport(0,0,c.width,c.height);gl.uniform2f(u.res,c.width,c.height);
 let t=0,last=0,lastDraw=0;
 let previousDepth=-1,previousColor=-1;
 const frameInterval=1000/30;
 if(window.matchMedia("(prefers-reduced-motion: reduce)").matches){params.current.motion=0;setMotion(0);}
 function frame(now:number){
 const v=params.current;
 const dt=last?Math.min(.08,(now-last)/1000):0;
 last=now;
 if(visible&&!document.hidden){
 t+=dt*v.motion/100*2;
 const changed=v.depth!==previousDepth||v.color!==previousColor;
 if(!lastDraw||changed||(v.motion>0&&now-lastDraw>=frameInterval-1)){
 lastDraw=now;
 previousDepth=v.depth;previousColor=v.color;
 gl!.uniform1f(u.t,t);gl!.uniform1f(u.amp,v.depth/100);gl!.uniform1f(u.iri,v.color/100);
 gl!.drawArrays(gl!.TRIANGLE_STRIP,0,4);
 }
 }
 raf=requestAnimationFrame(frame);
 }
 raf=requestAnimationFrame(frame);
 }catch(e){cleanup();setError(e instanceof Error?e.message:"Renderizador no compatible");}
 return cleanup;
 },[]);
 return (
 <main id="top" className="bg-[#030609] text-[#edf4f7]">
 <div className="relative isolate flex min-h-[100svh] flex-col overflow-hidden bg-[#030609] text-[#edf4f7]">
 <canvas ref={canvas} width={960} height={600} aria-hidden="true" className="pointer-events-none absolute inset-0 -z-20 h-full w-full object-cover object-[65%_center] sm:object-center" style={{visibility:error?"hidden":"visible"}}/>
 <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10 bg-[linear-gradient(90deg,rgba(3,6,9,.97),rgba(3,6,9,.76)_32%,rgba(3,6,9,.08)_100%)]"/>
 <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10 bg-gradient-to-t from-[#030609] via-transparent to-transparent"/>
 <header className="mx-auto flex w-[88%] max-w-[1440px] items-center justify-between gap-4 border-b border-white/10 py-7">
 <Link href="#top" className="text-lg font-semibold tracking-[.12em]">pascal<span className="text-[#8ecedc]">.</span>dev</Link>
 <nav aria-label="Main navigation" className="flex items-center gap-4 text-xs text-[#bacbd4] sm:gap-8 sm:text-sm"><Link href="#selected-work" className="py-3 transition-colors hover:text-white focus-visible:outline focus-visible:outline-2">Work</Link><Link href="#contact" className="inline-flex min-h-11 items-center gap-2 border-b border-[#8ecedc]/50 py-2 text-[#edf4f7] hover:border-[#8ecedc] focus-visible:outline focus-visible:outline-2">Contact <span aria-hidden="true">↗</span></Link></nav>
 </header>
 <section className="mx-auto flex w-[88%] max-w-[1440px] flex-1 flex-col items-start justify-center py-20 sm:py-28">
 <p className="mb-6 text-[10px] tracking-[.24em] text-[#8ecedc]">INDEPENDENT DIGITAL STUDIO</p>
 <h1 className="max-w-[13ch] text-[clamp(2.75rem,6.5vw,6.5rem)] font-medium leading-[1.04] tracking-[-.055em]">Digital experiences with intention<span className="text-[#8ecedc]">.</span></h1>
 <p className="mb-8 mt-6 max-w-[36ch] text-sm leading-relaxed text-[#b1c1ca] sm:text-base">Thoughtful design. Precise engineering. Digital products built to make a difference.</p>
 <Link href="#selected-work" className="inline-flex min-h-12 items-center gap-5 rounded-sm border border-white/40 px-6 py-3 text-sm transition-colors hover:bg-white/10 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4">Explore selected work <span aria-hidden="true">↗</span></Link>
 </section>
 <footer className="mx-auto flex w-[88%] max-w-[1440px] flex-wrap items-center justify-between gap-4 border-t border-white/15 py-5 text-[9px] tracking-[.15em] text-[#a0b5bf]">
 <Link href="#selected-work" className="inline-flex min-h-11 items-center gap-3 hover:text-white focus-visible:outline focus-visible:outline-2">01 — INTRODUCTION <span aria-hidden="true">↓</span></Link><span>GUATEMALA / WORLDWIDE</span>
 {!error&&<button type="button" className="min-h-11 px-2 text-[#c5dce4] focus-visible:outline focus-visible:outline-2" onClick={()=>setMotion(motion===0?22:0)}>{motion===0?"Play motion":"Pause motion"}</button>}
 </footer>
 </div>
 <section id="selected-work" aria-labelledby="work-title" className="mx-auto w-[88%] max-w-[1440px] scroll-mt-8 pb-24 pt-20 sm:pt-28">
 <div className="mb-10 flex flex-wrap items-end justify-between gap-6 border-b border-white/15 pb-8 sm:mb-16">
 <div><p className="mb-5 text-[10px] tracking-[.24em] text-[#8ecedc]">02 — SELECTED WORK</p><h2 id="work-title" className="text-[clamp(2.5rem,5vw,5rem)] font-medium leading-none tracking-[-.055em]">Work with purpose.</h2></div>
 <p className="max-w-[30ch] text-sm leading-relaxed text-[#b1c1ca]">Digital experiences built around real businesses and real needs.</p>
 </div>
 <div className="grid gap-x-10 gap-y-16 md:grid-cols-2 lg:gap-y-24">
 {selection.map((item,index)=>{const project=projects.find(p=>p.slug===item.slug);if(!project)return null;return <article key={item.slug} className={index===0?"md:col-span-2":""}>
 <Link href={`/projects/${project.slug}`} className="group block focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4">
 <div className="overflow-hidden rounded-sm border border-white/10 bg-[#0b151e] transition-colors duration-300 group-hover:border-[#8ecedc]/40"><Image src={item.image} alt={project.imageAlt} sizes={index===0?"88vw":"(min-width: 768px) 44vw, 88vw"} className="block h-auto w-full"/></div>
 <div className="mt-6 flex items-start justify-between gap-4 border-b border-white/10 pb-7"><div><p className="mb-2 text-[10px] tracking-[.15em] text-[#8ecedc]">{String(index+1).padStart(2,"0")} / {project.category}</p><h3 className="text-2xl font-medium tracking-[-.035em] sm:text-3xl lg:text-4xl">{project.title}</h3><p className="mt-3 max-w-[60ch] text-sm leading-relaxed text-[#b1c1ca]">{project.description}</p></div><span aria-hidden="true" className="text-xl text-[#8ecedc] motion-safe:transition-transform motion-safe:group-hover:translate-x-1 motion-safe:group-hover:-translate-y-1">↗</span></div>
 </Link></article>})}
 </div>
 </section>
 <section id="contact" aria-labelledby="contact-title" className="mx-auto w-[88%] max-w-[1440px] scroll-mt-8 border-t border-white/15 py-24 sm:py-32">
 <p className="mb-8 text-[10px] tracking-[.24em] text-[#8ecedc]">03 — START A CONVERSATION</p>
 <div className="grid items-end gap-10 lg:grid-cols-[1.4fr_1fr]">
 <h2 id="contact-title" className="max-w-[14ch] text-[clamp(2.8rem,6vw,6rem)] font-medium leading-[1.05] tracking-[-.055em]">What shall we build<span className="text-[#8ecedc]">?</span></h2>
 <div><p className="mb-7 max-w-[38ch] text-base leading-relaxed text-[#b1c1ca]">Tell me what you need to launch, improve, or simplify. Let&apos;s discuss the goal and the right next step.</p>
 <a href="https://wa.me/50242900009" target="_blank" rel="noopener noreferrer" className="inline-flex min-h-12 items-center gap-8 border-b border-[#8ecedc] py-3 text-lg hover:text-[#8ecedc] focus-visible:outline focus-visible:outline-2">Start a conversation <span aria-hidden="true">↗</span></a>
 <p className="mt-4 text-xs text-[#a0b5bf]">Direct contact via WhatsApp.</p></div>
 </div>
 </section>
 <footer className="mx-auto flex w-[88%] max-w-[1440px] flex-wrap items-center justify-between gap-5 border-t border-white/15 py-8 text-xs text-[#a0b5bf]">
 <span>Pascal.dev — Independent digital studio</span><a href="https://www.linkedin.com/in/josema-aguilar-dev" target="_blank" rel="noopener noreferrer" className="inline-flex min-h-11 items-center hover:text-white focus-visible:outline focus-visible:outline-2">LinkedIn ↗</a>
 </footer>
 </main>
 );
}
