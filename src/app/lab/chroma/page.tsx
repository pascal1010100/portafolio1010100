"use client";

import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { useEffect, useMemo, useRef, useState } from "react";
import * as THREE from "three";

type Finish = "original" | "refined";

function waveHeight(x: number, z: number, t: number): number {
  // CHROMA 004's original wave field — intentionally unchanged.
  const qx = x + 0.65 * Math.sin(z * 0.64 + t * 0.28);
  const qz = z + 0.38 * Math.cos(x * 0.83 - t * 0.2);
  return 0.55 * (
    0.54 * Math.sin(qx * 1.32 + qz * 0.52 - t * 0.68) +
    0.35 * Math.sin(qz * 1.17 - qx * 0.31 + t * 0.42) +
    0.095 * Math.sin(qx * 2.4 + qz * 0.81 - t * 0.52) +
    0.015 * Math.sin(qx * 4.7 - qz * 3.2 + t * 0.35)
  );
}

function deform(geometry: THREE.PlaneGeometry, time: number) {
  const positions = geometry.getAttribute("position") as THREE.BufferAttribute;
  for (let index = 0; index < positions.count; index += 1) {
    positions.setY(
      index,
      waveHeight(positions.getX(index), positions.getZ(index), time)
    );
  }
  positions.needsUpdate = true;
  geometry.computeVertexNormals();
}

function createStudio(
  renderer: THREE.WebGLRenderer,
  variant: Finish
): THREE.WebGLRenderTarget {
  const studio = new THREE.Scene();
  studio.background = new THREE.Color("#080d18");
  const panels: THREE.Mesh[] = [];

  function panel(
    x: number, y: number, z: number,
    width: number, height: number,
    color: string, intensity: number
  ) {
    const light = new THREE.Mesh(
      new THREE.PlaneGeometry(width, height),
      new THREE.MeshBasicMaterial({
        color: new THREE.Color(color).multiplyScalar(intensity),
        side: THREE.DoubleSide,
        toneMapped: false,
      })
    );
    light.position.set(x, y, z);
    light.lookAt(0, 0, 0);
    studio.add(light);
    panels.push(light);
  }

  if (variant === "original") {
    // Preserve the original arrangement and color balance for A/B evaluation.
    panel(-5, 7, 1, 9, 2, "#dceaff", 3);
    panel(5, 4, -3, 3, 9, "#b5c9ff", 2);
    panel(0, 8, -7, 8, 3, "#e9dcff", 2.5);
    panel(-7, 2, -4, 2, 6, "#438eab", 1.4);
  } else {
    // Broad soft silver key, two long reflected strips, subtle blue/violet fill.
    panel(-5, 9, 1, 11, 2.5, "#f2f6ff", 2.6);
    panel(4.5, 6, -3, 2.4, 9, "#d6e1ff", 2.0);
    panel(0, 9, 5, 12, 1.3, "#d4f0f8", 2.2);
    panel(-3, 4, -8, 8, 1.8, "#67799d", 1.2);
    panel(-8, 2, -4, 2.0, 7.5, "#376276", 0.85);
  }

  const pmrem = new THREE.PMREMGenerator(renderer);
  let target: THREE.WebGLRenderTarget;
  try {
    target = pmrem.fromScene(studio, variant === "refined" ? 0.10 : 0.06);
  } finally {
    pmrem.dispose();
    panels.forEach((p) => {
      p.geometry.dispose();
      (p.material as THREE.Material).dispose();
    });
  }
  return target;
}

function Liquid({ paused, finish }: { paused: boolean; finish: Finish }) {
  const { scene, gl } = useThree();
  const clock = useRef(0);
  const environments = useRef<{
    original: THREE.WebGLRenderTarget;
    refined: THREE.WebGLRenderTarget;
  } | null>(null);

  const geometry = useMemo(() => {
    const mesh = new THREE.PlaneGeometry(24, 24, 180, 180);
    mesh.rotateX(-Math.PI / 2);
    deform(mesh, 0);
    return mesh;
  }, []);

  const material = useMemo(() => new THREE.MeshPhysicalMaterial({
    color: "#c2d2d9",
    metalness: 1,
    roughness: 0.115,
    iridescence: 0.40,
    iridescenceIOR: 1.45,
    iridescenceThicknessRange: [230, 410],
    envMapIntensity: 1.65,
    clearcoat: 0.12,
    clearcoatRoughness: 0.09,
    side: THREE.DoubleSide,
  }), []);

  useEffect(() => {
    const previousEnvironment = scene.environment;
    const original = createStudio(gl, "original");
    const refined = createStudio(gl, "refined");
    environments.current = { original, refined };
    scene.environment = finish === "refined" ? refined.texture : original.texture;
    return () => {
      if (
        scene.environment === original.texture ||
        scene.environment === refined.texture
      ) {
        scene.environment = previousEnvironment;
      }
      environments.current = null;
      original.dispose();
      refined.dispose();
    };
    // Studio environments are prepared once per WebGL context.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [gl, scene]);

  useEffect(() => {
    const maps = environments.current;
    if (maps) {
      scene.environment = maps[finish].texture;
    }
    if (finish === "original") {
      material.color.set("#aebed1");
      material.metalness = 1;
      material.roughness = 0.17;
      material.iridescence = 0.85;
      material.iridescenceIOR = 1.45;
      material.iridescenceThicknessRange = [220, 480];
      material.envMapIntensity = 1.25;
      material.clearcoat = 0;
      material.clearcoatRoughness = 0;
    } else {
      material.color.set("#c2d2d9");
      material.metalness = 1;
      material.roughness = 0.115;
      material.iridescence = 0.40;
      material.iridescenceIOR = 1.45;
      material.iridescenceThicknessRange = [230, 410];
      material.envMapIntensity = 1.65;
      material.clearcoat = 0.12;
      material.clearcoatRoughness = 0.09;
    }
    material.needsUpdate = true;
  }, [finish, material, scene]);

  useFrame((_, dt) => {
    if (paused) return;
    clock.current += Math.min(dt, 0.05) * 0.45;
    deform(geometry, clock.current);
  });

  useEffect(() => () => {
    geometry.dispose();
    material.dispose();
  }, [geometry, material]);

  return <mesh
    geometry={geometry}
    material={material}
    frustumCulled={false}
  />;
}

export default function ChromaLab() {
  const [supported, setSupported] = useState(false);
  const [paused, setPaused] = useState(false);
  const [finish, setFinish] = useState<Finish>("refined");

  useEffect(() => {
    const probe = document.createElement("canvas");
    const context = probe.getContext("webgl2");
    setSupported(Boolean(context));
    context?.getExtension("WEBGL_lose_context")?.loseContext();
    setPaused(window.matchMedia("(prefers-reduced-motion: reduce)").matches);
  }, []);

  return (
    <main className="relative h-[100svh] overflow-hidden bg-[#080d18]">
      {supported ? (
        <Canvas
          dpr={[1, 1.5]}
          camera={{ position: [0.5, 2.7, -5.8], fov: 42, near: 0.1, far: 80 }}
          onCreated={({ camera }) => camera.lookAt(0, 0, 1)}
          gl={{ antialias: true, powerPreference: "low-power" }}
        >
          <color attach="background" args={["#080d18"]} />
          <fog attach="fog" args={["#080d18", 14, 30]} />
          <Liquid paused={paused} finish={finish} />
        </Canvas>
      ) : (
        <div className="grid h-full place-items-center px-6 text-center text-white/70">
          CHROMA — WebGL 2 required
        </div>
      )}

      <div className="pointer-events-none absolute left-5 top-5 text-[10px] tracking-[0.3em] text-white/75 sm:left-8 sm:top-8">
        PASCAL.DEV <span className="ml-3 text-white/35">/ CHROMA LAB</span>
      </div>

      <div className="absolute inset-x-5 bottom-5 flex flex-wrap items-end justify-between gap-3 sm:inset-x-8 sm:bottom-8">
        <div className="rounded-2xl border border-white/15 bg-[#070c16]/80 p-1 backdrop-blur-md" role="group" aria-label="Material comparison">
          <button
            type="button"
            aria-pressed={finish === "original"}
            onClick={() => setFinish("original")}
            className={`rounded-xl px-4 py-3 text-xs transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white ${finish === "original" ? "bg-white/15 text-white" : "text-white/55 hover:text-white"}`}
          >
            Original
          </button>
          <button
            type="button"
            aria-pressed={finish === "refined"}
            onClick={() => setFinish("refined")}
            className={`rounded-xl px-4 py-3 text-xs transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white ${finish === "refined" ? "bg-white/15 text-white" : "text-white/55 hover:text-white"}`}
          >
            Refined
          </button>
        </div>
        <button
          type="button"
          onClick={() => setPaused((p) => !p)}
          className="rounded-full border border-white/25 bg-[#070c16]/80 px-5 py-3 text-xs text-white backdrop-blur-md focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2"
        >
          {paused ? "Play" : "Pause"}
        </button>
      </div>
    </main>
  );
}
