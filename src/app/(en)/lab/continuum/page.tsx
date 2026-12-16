"use client";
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

export default function ContinuumLab(){
 const canvas=useRef<HTMLCanvasElement>(null);
 const params=useRef({motion:22,depth:55,color:72});
 const [motion,setMotion]=useState(22);
 const [depth,setDepth]=useState(55);
 const [color,setColor]=useState(72);
 const [error,setError]=useState("");
 useEffect(()=>{params.current={motion,depth,color};},[motion,depth,color]);
 useEffect(()=>{
 const c=canvas.current;
 if(!c)return;
 const gl=c.getContext("webgl",{alpha:false});
 if(!gl){setError("WebGL no disponible");return;}
 let raf=0;
 const shaders:WebGLShader[]=[];
 let program:WebGLProgram|null=null;
 let buffer:WebGLBuffer|null=null;
 const cleanup=()=>{
 cancelAnimationFrame(raf);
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
 if(!document.hidden){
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
 return <main className="min-h-screen bg-[#03070b] px-4 py-8 text-white">
 <div className="mx-auto max-w-[960px]">
 <div className="relative overflow-hidden rounded-lg bg-[#050a12]">
 <canvas ref={canvas} width={960} height={600} className="block h-auto w-full" aria-label="CHROMA Continuum animated metallic waves"/>
 <div className="pointer-events-none absolute left-[5%] top-[7%] font-sans text-[10px] tracking-[4px] text-[#e7eff5]">PASCAL.DEV</div>
 <div className="pointer-events-none absolute bottom-[6%] left-[5%] font-sans text-[10px] tracking-[3px] text-[#9cb7c5]">CHROMA / CONTINUUM</div>
 {error&&<p role="alert" className="absolute bottom-12 left-5 right-5 text-xs">{error}</p>}
 </div>
 <div className="mt-6 grid gap-4 sm:grid-cols-3">
 <label className="grid gap-2 text-sm">Movimiento — {motion}%<input type="range" className="accent-[#8ecedc]" min="0" max="100" value={motion} onChange={e=>setMotion(Number(e.target.value))}/></label>
 <label className="grid gap-2 text-sm">Profundidad — {depth}%<input type="range" className="accent-[#8ecedc]" min="0" max="100" value={depth} onChange={e=>setDepth(Number(e.target.value))}/></label>
 <label className="grid gap-2 text-sm">Tornasol — {color}%<input type="range" className="accent-[#8ecedc]" min="0" max="100" value={color} onChange={e=>setColor(Number(e.target.value))}/></label>
 </div>
 <div className="mt-5 flex gap-3">
 <button className="rounded-full border border-white/30 px-5 py-3 text-sm" onClick={()=>setMotion(motion===0?22:0)}>{motion===0?"Reanudar":"Pausar"}</button>
 <button className="rounded-full border border-white/30 px-5 py-3 text-sm" onClick={()=>{setMotion(22);setDepth(55);setColor(72);}}>Restablecer</button>
 </div>
 </div>
 </main>;
}
