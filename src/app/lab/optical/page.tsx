"use client"

import { Canvas, useFrame, useThree } from "@react-three/fiber"
import { useEffect, useMemo, useRef, useState } from "react"
import { AdditiveBlending, BufferGeometry, Float32BufferAttribute, Group, EdgesGeometry, PMREMGenerator, Scene, Mesh, PlaneGeometry, MeshBasicMaterial, DoubleSide, ShaderMaterial } from "three"
import { RoundedBoxGeometry } from "three/examples/jsm/geometries/RoundedBoxGeometry.js"

const settings = { transparency: .65, lighting: .30, density: .70, speed: .20 }

function StudioEnvironment() {
  const { gl, scene } = useThree()
  useEffect(() => {
    const studio = new Scene()
    const panels = [
      { p: [-4, 3, 2], s: [3, 5], color: "#b8eaff", intensity: 2.4 },
      { p: [4, 1, -3], s: [2, 5], color: "#339ac0", intensity: 1.8 },
      { p: [0, 5, 0], s: [5, 2], color: "#e4f5ff", intensity: 1.5 },
    ]
    for (const panel of panels) {
      const material = new MeshBasicMaterial({ color: panel.color, side: DoubleSide })
      material.color.multiplyScalar(panel.intensity)
      const mesh = new Mesh(new PlaneGeometry(panel.s[0], panel.s[1]), material)
      mesh.position.set(panel.p[0], panel.p[1], panel.p[2])
      mesh.lookAt(0, 0, 0)
      studio.add(mesh)
    }
    const pmrem = new PMREMGenerator(gl)
    const target = pmrem.fromScene(studio, .04)
    const previous = scene.environment
    scene.environment = target.texture
    return () => {
      scene.environment = previous
      target.dispose()
      pmrem.dispose()
      studio.traverse(object => {
        if (object instanceof Mesh) {
          object.geometry.dispose()
          object.material.dispose()
        }
      })
    }
  }, [gl, scene])
  return null
}

function Glass({ paused }: { paused: boolean }) {
  const group = useRef<Group>(null)
  const geometry = useMemo(() => new RoundedBoxGeometry(2.45, 2.45, 2.45, 4, .045), [])
  const edges = useMemo(() => new EdgesGeometry(geometry, 35), [geometry])
  useEffect(() => () => { geometry.dispose(); edges.dispose() }, [geometry, edges])
  useFrame((_, delta) => {
    if (group.current && !paused) group.current.rotation.y += Math.min(delta, .05) * settings.speed * .65
  })
  return (
    <group ref={group} rotation={[.32, -.65, .12]}>
      <mesh geometry={geometry}>
        <meshPhysicalMaterial color="#d9f4ff" metalness={0} roughness={.045} transmission={1} thickness={.32} ior={1.46} attenuationColor="#83c5d5" attenuationDistance={8} clearcoat={1} clearcoatRoughness={.04} envMapIntensity={.65} transparent opacity={settings.transparency} depthWrite={false} />
      </mesh>
      <lineSegments geometry={edges}>
        <lineBasicMaterial color="#8edcf2" transparent opacity={.48} depthWrite={false} />
      </lineSegments>
    </group>
  )
}

function Flow({ paused, compact }: { paused: boolean; compact: boolean }) {
  const geometry = useMemo(() => {
    const positions: number[] = []
    const rows = Math.round((compact ? 64 : 110) * settings.density)
    const samples = compact ? 150 : 240
    for (let row = 0; row < rows; row++) {
      for (let i = 0; i < samples; i++) positions.push(i / (samples - 1), row / (rows - 1), 0)
    }
    const result = new BufferGeometry()
    result.setAttribute("position", new Float32BufferAttribute(positions, 3))
    return result
  }, [compact])
  const material = useMemo(() => new ShaderMaterial({
    transparent: true, depthWrite: false, blending: AdditiveBlending,
    uniforms: { time: { value: 0 }, pixelRatio: { value: 1 } },
    vertexShader: `
      uniform float time;
      uniform float pixelRatio;
      varying float glow;
      void main() {
        float u = position.x;
        float v = position.y-.5;
        float x = (u-.5)*12.0;
        float y = .52*sin(x*.95-time)+.22*sin(x*1.8+v*3.0-time*.6)+v*(1.1+.55*cos(x*.7));
        float z = .55*cos(x*.68+time*.45)+v*1.65;
        vec4 mv = modelViewMatrix*vec4(x,y,z,1.0);
        gl_Position = projectionMatrix*mv;
        gl_PointSize = clamp(15.0*pixelRatio/-mv.z, 1.0, 3.0);
        glow = smoothstep(0.0,.15,u)*(1.0-smoothstep(.85,1.0,u))*(.35+.65*pow(.5+.5*sin(x*1.1+v*4.0-time),2.0));
      }
    `,
    fragmentShader: `
      varying float glow;
      void main() {
        float d = length(gl_PointCoord-.5);
        float alpha = (1.0-smoothstep(.12,.5,d))*glow*.85;
        gl_FragColor = vec4(.32,.76,.94,alpha);
      }
    `
  }), [])
  const gl = useThree(state => state.gl)
  useEffect(() => { material.uniforms.pixelRatio.value = gl.getPixelRatio() }, [gl, material, compact])
  useEffect(() => () => geometry.dispose(), [geometry])
  useEffect(() => () => material.dispose(), [material])
  useFrame((_, delta) => {
    if (!paused) material.uniforms.time.value += Math.min(delta,.05)*settings.speed*2.5
  })
  return <points geometry={geometry} material={material} frustumCulled={false} />
}

export default function OpticalLab() {
  const [paused, setPaused] = useState(true)
  const [compact, setCompact] = useState(false)
  const [supported, setSupported] = useState<boolean | null>(null)
  const [visible, setVisible] = useState(true)
  useEffect(() => {
    const media = window.matchMedia("(prefers-reduced-motion: reduce)")
    const update = () => setPaused(media.matches)
    const resize = () => setCompact(window.innerWidth < 700)
    const visibility = () => setVisible(!document.hidden)
    const canvas = document.createElement("canvas")
    const context = canvas.getContext("webgl2")
    setSupported(Boolean(context))
    context?.getExtension("WEBGL_lose_context")?.loseContext()
    update(); resize(); visibility()
    media.addEventListener("change", update)
    window.addEventListener("resize", resize)
    document.addEventListener("visibilitychange", visibility)
    return () => {
      media.removeEventListener("change", update)
      window.removeEventListener("resize", resize)
      document.removeEventListener("visibilitychange", visibility)
    }
  }, [])
  return (
    <main className="relative isolate h-[100svh] w-full overflow-hidden bg-[#03070a]">
      <div aria-hidden="true" className="absolute inset-0 [background:radial-gradient(ellipse_at_50%_55%,#123444_0%,#07151e_35%,#03070a_75%)]" />
      <div className="absolute inset-0" role="img" aria-label="Smoked optical glass cube intersected by a flowing cyan particle wave">
        {supported === true && <Canvas dpr={compact ? 1 : [1, 1.5]} camera={{ position: [0, 0, 8.5], fov: compact ? 47 : 39 }} frameloop={paused || !visible ? "demand" : "always"} gl={{ alpha: true, antialias: true, powerPreference: "low-power" }}>
          <StudioEnvironment />
          <ambientLight intensity={settings.lighting} />
          <directionalLight position={[-3, 5, 4]} intensity={settings.lighting * 3} color="#d5f3ff" />
          <Flow paused={paused || !visible} compact={compact} />
          <Glass paused={paused || !visible} />
        </Canvas>}
      </div>
      {supported === false && <p className="absolute inset-0 grid place-items-center px-6 text-center text-slate-300">This optical prototype requires WebGL 2.</p>}
      <div className="absolute bottom-5 right-5">
        <button type="button" aria-pressed={paused} onClick={() => setPaused(value => !value)} className="min-h-11 rounded-full border border-white/20 bg-black/40 px-5 text-xs text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-cyan-200">{paused ? "Resume motion" : "Pause motion"}</button>
      </div>
    </main>
  )
}
