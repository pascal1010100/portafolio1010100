"use client";

import { useEffect, useRef, useState } from "react";
import * as THREE from "three";
import { RoomEnvironment } from "three/examples/jsm/environments/RoomEnvironment.js";
import styles from "./orbit.module.css";

// A closed, thick, twisted ribbon. Both shapes share identical topology,
// so the studio mark can continuously unfold instead of swapping objects.
function ribbon(shape: number) {
  const rings = 144, sides = 32;
  const positions: number[] = [], indices: number[] = [];
  for (let i = 0; i <= rings; i++) {
    const t = i / rings * Math.PI * 2;
    const radius = 1.22 + shape * .22 * Math.cos(t * 3);
    const centerZ = (.23 + shape * .27) * Math.sin(t * 2);
    const twist = t * 1.5 + shape * .65;
    for (let j = 0; j <= sides; j++) {
      const v = j / sides * Math.PI * 2;
      const a = (.46 - shape * .06) * Math.cos(v);
      const b = (.115 + shape * .05) * Math.sin(v);
      const radial = a * Math.cos(twist) - b * Math.sin(twist);
      const z = a * Math.sin(twist) + b * Math.cos(twist);
      positions.push((radius + radial) * Math.cos(t), (radius + radial) * Math.sin(t), centerZ + z);
      if (i < rings && j < sides) {
        const k = i * (sides + 1) + j;
        indices.push(k, k + sides + 1, k + 1, k + 1, k + sides + 1, k + sides + 2);
      }
    }
  }
  const geometry = new THREE.BufferGeometry();
  geometry.setAttribute("position", new THREE.Float32BufferAttribute(positions, 3));
  geometry.setIndex(indices);
  geometry.computeVertexNormals();
  // Weld the radial seam and the half-turn cross-section seam analytically.
  const normal = geometry.getAttribute("normal");
  const blend = (a: number, b: number) => {
    const n = new THREE.Vector3(normal.getX(a)+normal.getX(b),normal.getY(a)+normal.getY(b),normal.getZ(a)+normal.getZ(b)).normalize();
    normal.setXYZ(a,n.x,n.y,n.z);normal.setXYZ(b,n.x,n.y,n.z);
  };
  for(let i=0;i<=rings;i++)blend(i*(sides+1),i*(sides+1)+sides);
  for(let j=0;j<sides;j++)blend(j,rings*(sides+1)+(j+sides/2)%sides);
  normal.needsUpdate = true;
  return geometry;
}

export default function OrbitScene() {
  const holder = useRef<HTMLDivElement>(null);
  const canvas = useRef<HTMLCanvasElement>(null);
  const pauseRef = useRef(false);
  const wake = useRef<() => void>(() => {});
  const [paused, setPaused] = useState(false);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    const host = holder.current;
    const surface = canvas.current;
    const zone = host?.closest<HTMLElement>("[data-orbit-zone]");
    if (!host || !surface || !zone) return;
    const preference = window.matchMedia("(prefers-reduced-motion: reduce)");
    pauseRef.current = preference.matches;
    setPaused(preference.matches);
    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({canvas: surface, alpha: true, antialias: true, powerPreference: "low-power"});
    } catch {
      return;
    }
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.6));
    renderer.setClearColor(0x000000, 0);
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.15;
    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(34, 1, .1, 40);
    camera.position.set(0, 0, 6.6);
    const geometry = ribbon(0);
    const unfolded = ribbon(1);
    geometry.morphAttributes.position = [unfolded.getAttribute("position").clone()];
    geometry.morphAttributes.normal = [unfolded.getAttribute("normal").clone()];
    unfolded.dispose();
    const material = new THREE.MeshPhysicalMaterial({
      color: 0xd5e1e9, metalness: .86, roughness: .25, clearcoat: .8,
      clearcoatRoughness: .18, iridescence: .64, iridescenceIOR: 1.38,
      iridescenceThicknessRange: [180, 430], side: THREE.DoubleSide,
    });
    const mesh = new THREE.Mesh(geometry, material);
    scene.add(mesh);
    const pmrem = new THREE.PMREMGenerator(renderer);
    const environment = new RoomEnvironment();
    const environmentMap = pmrem.fromScene(environment, .05);
    scene.environment = environmentMap.texture;
    environment.dispose();
    pmrem.dispose();
    const cyan = new THREE.DirectionalLight(0x93dbea, 2.5);
    cyan.position.set(-3,2,3);
    scene.add(cyan);
    const amber = new THREE.DirectionalLight(0xffc3a0, 1.6);
    amber.position.set(3,-2,1);
    scene.add(amber);
    let frame = 0, last = 0, lastDraw = 0, time = 0, progress = 0, visible = true, disposed = false;
    let first = true, dirty = true;
    let currentX = 0, currentY = 0, targetX = 0, targetY = 0;
    const scrollProgress = () => {
      const bounds = zone.getBoundingClientRect();
      const span = Math.max(1, bounds.height - window.innerHeight);
      return Math.max(0, Math.min(1, -bounds.top / span));
    };
    const tick = (now: number) => {
      frame = 0;
      if (disposed || !visible || document.hidden) return;
      const dt = last ? Math.min(.05,(now-last)/1000) : .016;
      last = now;
      const moving = !pauseRef.current;
      if(moving) {
        time += dt;
        const ease = 1 - Math.exp(-dt*4);
        progress += (scrollProgress()-progress)*ease;
        currentX += (targetX-currentX)*ease;
        currentY += (targetY-currentY)*ease;
        mesh.rotation.set(-.32 + progress*.62 + currentY*.18, -.35 + progress*1.45 + currentX*.28 + Math.sin(time*.36)*.13, -.22 + progress*.55 + time*.055);
        if(mesh.morphTargetInfluences) mesh.morphTargetInfluences[0]=progress;
      } else if(first) {
        mesh.rotation.set(-.32,-.35,-.22);
      }
      if (first || dirty || (moving && now-lastDraw >= 1000/30-1)) {
        renderer.render(scene,camera); lastDraw=now; dirty=false;
        if(first){first=false;setReady(true);}
      }
      if(moving)frame=requestAnimationFrame(tick);
      else last=0;
    };
    const schedule = () => {
      if (!disposed && visible && !document.hidden && !frame && (!pauseRef.current || dirty || first)) frame=requestAnimationFrame(tick);
    };
    const sync = () => {
      cancelAnimationFrame(frame);frame=0;last=0;schedule();
    };
    wake.current = sync;
    const resize = () => {
      const w=host.clientWidth,h=host.clientHeight;
      if(!w||!h)return;
      renderer.setSize(w,h,false);
      camera.aspect=w/h;
      camera.position.z=Math.max(6.6,6.15/Math.max(.5,camera.aspect));
      camera.updateProjectionMatrix();
      dirty=true;schedule();
    };
    const observer = new IntersectionObserver(([entry]) => {visible=entry.isIntersecting;sync();});
    observer.observe(host);
    const resizeObserver = new ResizeObserver(resize);
    resizeObserver.observe(host);
    const pointer = (event: PointerEvent) => {
      if(event.pointerType==="touch"&&event.type==="pointermove")return;
      const bounds=host.getBoundingClientRect();
      targetX=Math.max(-1,Math.min(1,(event.clientX-bounds.left)/Math.max(1,bounds.width)*2-1));
      targetY=Math.max(-1,Math.min(1,(event.clientY-bounds.top)/Math.max(1,bounds.height)*2-1));
    };
    const leave = () => {targetX=0;targetY=0;};
    const onPreference = (event: MediaQueryListEvent) => {
      if(event.matches){pauseRef.current=true;setPaused(true);sync();}
    };
    const lost = (event: Event) => {event.preventDefault();disposed=true;cancelAnimationFrame(frame);setReady(false);};
    host.addEventListener("pointermove",pointer,{passive:true});
    host.addEventListener("pointerdown",pointer,{passive:true});
    host.addEventListener("pointerleave",leave);
    host.addEventListener("pointerup",leave);
    host.addEventListener("pointercancel",leave);
    surface.addEventListener("webglcontextlost",lost);
    document.addEventListener("visibilitychange",sync);
    preference.addEventListener("change",onPreference);
    resize();
    return () => {
      disposed=true;wake.current=()=>{};cancelAnimationFrame(frame);
      observer.disconnect();resizeObserver.disconnect();
      host.removeEventListener("pointermove",pointer);host.removeEventListener("pointerdown",pointer);
      host.removeEventListener("pointerleave",leave);host.removeEventListener("pointerup",leave);host.removeEventListener("pointercancel",leave);
      surface.removeEventListener("webglcontextlost",lost);document.removeEventListener("visibilitychange",sync);preference.removeEventListener("change",onPreference);
      geometry.dispose();material.dispose();environmentMap.dispose();renderer.dispose();
    };
  }, []);

  return (
    <div className={styles.visual} ref={holder} data-orbit-visual>
      <div className={styles.visualGlow} aria-hidden="true"/>
      <svg viewBox="0 0 420 420" className={styles.fallback} aria-hidden="true" style={{visibility:ready?"hidden":"visible"}}>
        <defs><linearGradient id="orbit-silver" x1="0" y1="0" x2="1" y2="1"><stop stopColor="#36424d"/><stop offset=".27" stopColor="#cddde4"/><stop offset=".44" stopColor="#455963"/><stop offset=".68" stopColor="#b6a4c9"/><stop offset="1" stopColor="#25323d"/></linearGradient></defs>
        <path d="M91 129 C139 21 315 41 337 154 C360 268 261 373 155 346 C56 321 46 229 91 129Z" fill="none" stroke="url(#orbit-silver)" strokeWidth="42" transform="rotate(-28 210 210)"/>
        <path d="M107 123 C176 40 303 78 309 181 C316 281 215 345 151 294 C92 246 61 188 107 123Z" fill="none" stroke="#c4e2e9" strokeOpacity=".22" strokeWidth="2"/>
      </svg>
      <canvas ref={canvas} aria-hidden="true" className={styles.canvas} style={{visibility:ready?"visible":"hidden"}}/>
      {ready && <button className={styles.motion} type="button" onClick={() => {pauseRef.current=!pauseRef.current;setPaused(pauseRef.current);wake.current();}}>{paused?"Play motion":"Pause motion"}</button>}
    </div>
  );
}
