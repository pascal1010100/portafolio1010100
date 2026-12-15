import { expect, test } from "@playwright/test"

test("the cursor wake stays local and completely settles", async ({ page }) => {
  await page.setViewportSize({ width: 1600, height: 900 })
  await page.emulateMedia({ reducedMotion: "no-preference" })
  await page.addInitScript(() => {
    const state = { fragment: "", vertex: "", vertices: [] as number[], triangles: [] as number[], wake: [] as number[] }
    Object.defineProperty(window, "__waterQA", { value: state })
    const proto = WebGLRenderingContext.prototype
    const shaderSource = proto.shaderSource, getUniform = proto.getUniformLocation, uniform4fv = proto.uniform4fv
    const names = new WeakMap<WebGLUniformLocation, string>()
    proto.shaderSource = function (shader, source) {
      if (source.includes("surfacePosition=vec3(")) state.vertex = source
      if (source.includes("vec2 localWake()")) state.fragment = source
      shaderSource.call(this, shader, source)
    }
    const bufferData = proto.bufferData
    proto.bufferData = function (target, data, usage) {
      if (data instanceof Float32Array && data.length > 8) state.vertices = Array.from(data)
      if (data instanceof Uint16Array) state.triangles = Array.from(data)
      Reflect.apply(bufferData, this, [target, data, usage])
    }
    proto.getUniformLocation = function (program, name) {
      const location = getUniform.call(this, program, name)
      if (location) names.set(location, name)
      return location
    }
    proto.uniform4fv = function (location, value) {
      if (location && names.get(location) === "ripples[0]") state.wake = Array.from(value as Float32Array)
      uniform4fv.call(this, location, value)
    }
  })
  await page.goto("/")
  const canvas = page.locator("[data-continuum-hero] canvas")
  await expect(canvas).toHaveCSS("visibility", "visible", { timeout: 20000 })
  const rect = await canvas.boundingBox()
  if (!rect) throw new Error("Water canvas has no bounds")
  await page.mouse.move(rect.x + rect.width * .8, rect.y + rect.height * .6)
  await expect.poll(() => page.evaluate(() => {
    const s = (window as unknown as { __waterQA: { wake: number[] } }).__waterQA
    return s.wake.some((v, i) => i % 4 === 3 && v > 0)
  })).toBe(true)
  // Render the shipped shader at a bounded resolution. Adaptive quality in the
  // live scene may resize its buffer between frames; compare at one resolution.
  const result = await page.evaluate(() => {
    const state = (window as unknown as { __waterQA: { fragment: string; vertex: string; vertices: number[]; triangles: number[]; wake: number[] } }).__waterQA
    const liveWake = state.wake.slice()
    const vertices = state.vertices.slice(), triangles = state.triangles.slice()
    const c = document.createElement("canvas"); c.width = 160; c.height = 100
    const gl = c.getContext("webgl", { alpha: false, preserveDrawingBuffer: true })!
    if (!gl) throw new Error("WebGL unavailable")
    const compile = (kind: number, source: string) => {
      const s = gl.createShader(kind)!
      gl.shaderSource(s, source); gl.compileShader(s)
      if (!gl.getShaderParameter(s, gl.COMPILE_STATUS)) throw new Error(gl.getShaderInfoLog(s) || "Shader failure")
      return s
    }
    const pr = gl.createProgram()!
    gl.attachShader(pr, compile(gl.VERTEX_SHADER, state.vertex))
    gl.getExtension("OES_standard_derivatives")
    gl.attachShader(pr, compile(gl.FRAGMENT_SHADER, state.fragment)); gl.linkProgram(pr)
    if (!gl.getProgramParameter(pr, gl.LINK_STATUS)) throw new Error(gl.getProgramInfoLog(pr) || "Link failure")
    gl.useProgram(pr); gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer())
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array(vertices), gl.STATIC_DRAW)
    gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER, gl.createBuffer())
    gl.bufferData(gl.ELEMENT_ARRAY_BUFFER, new Uint16Array(triangles), gl.STATIC_DRAW)
    gl.enable(gl.DEPTH_TEST)
    const p = gl.getAttribLocation(pr,"p"); gl.enableVertexAttribArray(p); gl.vertexAttribPointer(p,2,gl.FLOAT,false,0,0)
    const u = (name: string) => gl.getUniformLocation(pr,name)
    gl.viewport(0,0,160,100); gl.uniform2f(u("res"),160,100)
    gl.uniform1f(u("t"),0); gl.uniform1f(u("amp"),.55); gl.uniform1f(u("iri"),.72)
    const render = () => {
      gl.clear(gl.COLOR_BUFFER_BIT|gl.DEPTH_BUFFER_BIT)
      gl.drawElements(gl.TRIANGLES,triangles.length,gl.UNSIGNED_SHORT,0)
      const bytes = new Uint8Array(160*100*4); gl.readPixels(0,0,160,100,gl.RGBA,gl.UNSIGNED_BYTE,bytes)
      return bytes
    }
    const data = new Float32Array(48)
    gl.uniform4fv(u("ripples[0]"),data); gl.uniform1f(u("rippleTime"),0)
    const before = render()
    const index = liveWake.findIndex((v,i)=>i%4===3 && v>0)-3
    const x = liveWake[index], y = liveWake[index+1]
    data.set([x,y,0,.65]); gl.uniform4fv(u("ripples[0]"),data); gl.uniform1f(u("rippleTime"),.15)
    const after = render(); let near = 0, far = 0
    for(let py=0;py<100;py++)for(let px=0;px<160;px++){
      const i=(py*160+px)*4, changed=[0,1,2].some(k=>Math.abs(before[i+k]-after[i+k])>2)
      const radius=Math.hypot(px-x*160,py-y*100)/100
      if(changed && radius<.24)near++
      if(changed && radius>.28)far++
    }
    gl.uniform1f(u("rippleTime"),2); const end=render()
    return {near,far,settled:end.every((v,i)=>v===before[i]),error:gl.getError()}
  })
  expect(result.near).toBeGreaterThan(20)
  expect(result.far).toBe(0)
  expect(result.settled).toBe(true)
  expect(result.error).toBe(0)
})
