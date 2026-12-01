"use client"

import { useEffect, useMemo, useRef } from "react"
import { Canvas, useFrame, useThree } from "@react-three/fiber"
import { BufferGeometry, Float32BufferAttribute, ShaderMaterial, AdditiveBlending } from "three"

type SceneComposition = "phone" | "tablet" | "desktop"

function Organism({ active, lowQuality, reduceMotion }: { active: boolean; lowQuality: boolean; reduceMotion: boolean }) {
  const phase = useRef(0)
  const size = useThree(state => state.size)
  const invalidate = useThree(state => state.invalidate)
  const geometry = useMemo(() => {
    const positions: number[] = []
    const strands: number[] = []
    const count = 48
    const steps = lowQuality ? 180 : 320
    for (let j = 0; j < count; j++) {
      for (let k = 0; k < steps; k++) {
        for (const n of [k, k + 1]) {
          positions.push(n / steps * Math.PI * 2, 0, 0)
          strands.push(j)
        }
      }
    }
    const g = new BufferGeometry()
    g.setAttribute("position", new Float32BufferAttribute(positions, 3))
    g.setAttribute("strand", new Float32BufferAttribute(strands, 1))
    return g
  }, [lowQuality])
  const material = useMemo(() => new ShaderMaterial({
    transparent: true,
    depthWrite: false,
    depthTest: false,
    blending: AdditiveBlending,
    uniforms: { phase: { value: 0 }, aspect: { value: 1 } },
    vertexShader: `
      attribute float strand;
      uniform float phase;
      uniform float aspect;
      varying float vStrand;
      varying float vDepth;
      varying float vLight;
      void main() {
        float u = position.x;
        float a = strand / 48.0 * 6.28318530718;
        float r = 1.0 + .16*sin(3.0*u+a+phase) + .09*cos(5.0*u-2.0*a-phase);
        float x = r*cos(u)*(.88+.24*sin(a))+.18*sin(a+u*2.0+phase);
        float y = r*sin(u)*(.74+.16*cos(a))+.12*cos(a+u*3.0);
        float z = .20*sin(a+2.0*u+phase*.45)+.12*cos(3.0*u-a);
        // Each closed filament begins as a square slice of a rotating cube.
        float squareRadius = .68/max(abs(cos(u)),abs(sin(u)));
        vec3 cube = vec3(squareRadius*cos(u),squareRadius*sin(u),mix(-.68,.68,strand/47.0));
        float yaw = .55 + .15*sin(phase*.5);
        float pitch = .38;
        cube = vec3(cube.x*cos(yaw)+cube.z*sin(yaw),cube.y,-cube.x*sin(yaw)+cube.z*cos(yaw));
        cube = vec3(cube.x,cube.y*cos(pitch)-cube.z*sin(pitch),cube.y*sin(pitch)+cube.z*cos(pitch));
        // Hold both endpoints and ease through the transformation.
        float morph = smoothstep(.18,.82,.5+.5*cos(phase));
        vec3 form = mix(cube,vec3(x,y,z),morph);
        x = form.x;
        y = form.y;
        z = form.z;
        float perspective = 1.0/(1.0-z*.16);
        float scale = .62*perspective;
        gl_Position = vec4(x*scale/max(aspect,1.0), -y*scale*min(aspect,1.0), z*.25, 1.0);
        vDepth = smoothstep(-.75,.75,z);
        vLight = .5+.5*cos(u-1.1);
        vStrand = strand;
      }
    `,
    fragmentShader: `
      varying float vStrand;
      varying float vDepth;
      varying float vLight;
      void main() {
        vec3 tint = mod(vStrand,4.0)<.5 ? vec3(.45,.82,.94) : vec3(.78,.87,.92);
        tint = mix(tint*vec3(.72,.85,.95), vec3(.89,.94,.98), vLight*.42);
        float opacity = (.065+.15*vStrand/48.0)*mix(.55,1.35,vDepth)*mix(.75,1.2,vLight);
        gl_FragColor = vec4(tint, opacity);
      }
    `,
  }), [])
  useEffect(() => {
    material.uniforms.aspect.value = size.width / Math.max(1, size.height)
    invalidate()
  }, [material, size.width, size.height, invalidate])
  useEffect(() => {
    if (reduceMotion) {
      phase.current = 0
      material.uniforms.phase.value = 0
      invalidate()
    }
  }, [reduceMotion, material, invalidate])
  useEffect(() => () => geometry.dispose(), [geometry])
  useEffect(() => () => material.dispose(), [material])
  useFrame((_, delta) => {
    if (!active || reduceMotion) return
    phase.current = (phase.current + Math.min(delta, .05) * .38) % (Math.PI * 40)
    material.uniforms.phase.value = phase.current
  })
  return <lineSegments geometry={geometry} material={material} frustumCulled={false} />
}

export function SpatialScene({ active, composition, lowQuality, reduceMotion }: {
  active: boolean
  composition: SceneComposition
  lowQuality: boolean
  pointerActive: boolean
  reduceMotion: boolean
}) {
  const dpr: number | [number, number] = lowQuality ? 1 : composition === "desktop" ? [1, 1.55] : [1, 1.25]
  return (
    <div className="relative h-full w-full" style={{ background: "radial-gradient(ellipse at 48% 46%, rgba(25,67,84,.36) 0%, rgba(7,30,39,.20) 32%, transparent 72%)" }}>
      <Canvas dpr={dpr} frameloop={active && !reduceMotion ? "always" : "demand"} gl={{ alpha: true, antialias: true, powerPreference: "low-power" }}>
        <Organism active={active} lowQuality={lowQuality} reduceMotion={reduceMotion} />
      </Canvas>
    </div>
  )
}
