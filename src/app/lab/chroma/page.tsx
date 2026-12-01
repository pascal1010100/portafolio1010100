"use client";

import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { useEffect, useMemo, useState } from "react";
import * as THREE from "three";

function Liquid({ paused }: { paused: boolean }) {
  const { scene, gl } = useThree();
  const geometry = useMemo(() => {
    const g = new THREE.PlaneGeometry(24, 24, 180, 180);
    g.rotateX(-Math.PI / 2);
    return g;
  }, []);
  const material = useMemo(() => new THREE.MeshPhysicalMaterial({
    color: "#aebed1", metalness: 1, roughness: 0.17,
    iridescence: 0.85, iridescenceIOR: 1.45,
    iridescenceThicknessRange: [220, 480], envMapIntensity: 1.25,
    side: THREE.DoubleSide
  }), []);
  useEffect(() => {
    const studio = new THREE.Scene();
    studio.background = new THREE.Color("#080d18");
    const panels: THREE.Mesh[] = [];
    function panel(x:number,y:number,z:number,w:number,h:number,color:string,intensity:number) {
      const mesh = new THREE.Mesh(new THREE.PlaneGeometry(w,h),
        new THREE.MeshBasicMaterial({color: new THREE.Color(color).multiplyScalar(intensity),side:THREE.DoubleSide}));
      mesh.position.set(x,y,z); mesh.lookAt(0,0,0); studio.add(mesh); panels.push(mesh);
    }
    panel(-5,7,1,9,2,"#dceaff",3);
    panel(5,4,-3,3,9,"#b5c9ff",2);
    panel(0,8,-7,8,3,"#e9dcff",2.5);
    panel(-7,2,-4,2,6,"#438eab",1.4);
    const pmrem = new THREE.PMREMGenerator(gl);
    const target = pmrem.fromScene(studio,0.06);
    const previous = scene.environment;
    scene.environment = target.texture;
    return () => {scene.environment=previous;target.dispose();pmrem.dispose();panels.forEach(p=>{p.geometry.dispose();(p.material as THREE.Material).dispose();});};
  }, [gl,scene]);
  const clock = useMemo(()=>({t:0}),[]);
  useFrame((_,dt)=>{
    if(!paused) clock.t+=Math.min(dt,.05)*.45;
    const t=clock.t;
    const p=geometry.attributes.position;
    for(let i=0;i<p.count;i++){
      const x=p.getX(i),z=p.getZ(i);
      const qx=x+.65*Math.sin(z*.64+t*.28);
      const qz=z+.38*Math.cos(x*.83-t*.2);
      const y=.55*(.54*Math.sin(qx*1.32+qz*.52-t*.68)+.35*Math.sin(qz*1.17-qx*.31+t*.42)+.095*Math.sin(qx*2.4+qz*.81-t*.52)+.015*Math.sin(qx*4.7-qz*3.2+t*.35));
      p.setY(i,y);
    }
    p.needsUpdate=true; geometry.computeVertexNormals();
  });
  useEffect(()=>()=>{geometry.dispose();material.dispose();},[geometry,material]);
  return <mesh geometry={geometry} material={material} frustumCulled={false}/>;
}
export default function ChromaLab(){
  const [supported,setSupported]=useState(false);
  const [paused,setPaused]=useState(true);
  useEffect(()=>{
    const probe=document.createElement("canvas");
    const context=probe.getContext("webgl2");
    setSupported(Boolean(context));
    context?.getExtension("WEBGL_lose_context")?.loseContext();
    setPaused(window.matchMedia("(prefers-reduced-motion: reduce)").matches);
  },[]);
  return <main className="relative h-[100svh] overflow-hidden bg-[#080d18]">
    {supported?<Canvas dpr={[1,1.5]} camera={{position:[.5,2.7,-5.8],fov:42,near:.1,far:80}} onCreated={({camera})=>camera.lookAt(0,0,1)} gl={{antialias:true,powerPreference:"low-power"}}><color attach="background" args={["#080d18"]}/><fog attach="fog" args={["#080d18",14,30]}/><Liquid paused={paused}/></Canvas>:<div className="grid h-full place-items-center text-white/70">CHROMA — WebGL 2 required</div>}
    <button type="button" onClick={()=>setPaused(p=>!p)} className="absolute bottom-6 right-6 rounded-full border border-white/30 bg-black/50 px-5 py-3 text-sm text-white focus-visible:outline focus-visible:outline-2">{paused?"Play":"Pause"}</button>
  </main>;
}
