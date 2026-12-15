import { expect, test } from "@playwright/test"

// Hold the ambient surface still while exercising the real pointer and shader.
// A camera shift would change distant pixels and fail this regression.
test("the cursor disturbs nearby water while distant water stays fixed", async ({ page }) => {
  await page.setViewportSize({ width: 1600, height: 900 })
  await page.emulateMedia({ reducedMotion: "no-preference" })
  await page.addInitScript(() => {
    const proto = WebGLRenderingContext.prototype
    const getUniform = proto.getUniformLocation
    const uniform = proto.uniform1f
    const draw = proto.drawArrays
    const names = new WeakMap<WebGLUniformLocation, string>()
    const state = { capture: false, pixels: [] as number[], width: 0, height: 0 }
    Object.defineProperty(window, "__waterPixels", { value: state })
    proto.getUniformLocation = function (program, name) {
      const location = getUniform.call(this, program, name)
      if (location) names.set(location, name)
      return location
    }
    proto.uniform1f = function (location, value) {
      return uniform.call(this, location, location && names.get(location) === "t" ? 0 : value)
    }
    proto.drawArrays = function (...args) {
      draw.apply(this, args)
      if (!state.capture) return
      state.width = this.drawingBufferWidth
      state.height = this.drawingBufferHeight
      const pixels = new Uint8Array(state.width * state.height * 4)
      this.readPixels(0, 0, state.width, state.height, this.RGBA, this.UNSIGNED_BYTE, pixels)
      state.pixels = Array.from(pixels)
      state.capture = false
    }
  })
  await page.goto("/")
  const canvas = page.locator("[data-continuum-hero] canvas")
  await expect(canvas).toHaveCSS("visibility", "visible", { timeout: 20000 })
  const capture = async () => {
    await page.evaluate(() => { (window as unknown as { __waterPixels: { capture: boolean } }).__waterPixels.capture = true })
    await expect.poll(() => page.evaluate(() => (window as unknown as { __waterPixels: { capture: boolean } }).__waterPixels.capture)).toBe(false)
    return page.evaluate(() => {
      const s = (window as unknown as { __waterPixels: { pixels: number[]; width: number; height: number } }).__waterPixels
      return { pixels: s.pixels, width: s.width, height: s.height }
    })
  }
  const before = await capture()
  const rect = await canvas.boundingBox()
  if (!rect) throw new Error("Water canvas has no bounds")
  const pointer = { x: rect.x + rect.width * .80, y: rect.y + rect.height * .60 }
  await page.mouse.move(pointer.x, pointer.y)
  const after = await capture()
  expect(after.width).toBe(before.width)
  expect(after.height).toBe(before.height)
  const scale = Math.max(rect.width / before.width, rect.height / before.height)
  const centerX = (pointer.x - rect.x - (rect.width - before.width * scale) / 2) / scale
  const centerY = before.height - (pointer.y - rect.y - (rect.height - before.height * scale) / 2) / scale
  let nearChanges = 0, farChanges = 0
  for (let y = 0; y < before.height; y += 3) for (let x = 0; x < before.width; x += 3) {
    const i = (y * before.width + x) * 4
    const changed = [0, 1, 2].some(channel => Math.abs(before.pixels[i + channel] - after.pixels[i + channel]) > 2)
    const radius = Math.hypot(x - centerX, y - centerY) / before.height
    if (changed && radius < .24) nearChanges++
    if (changed && radius > .28) farChanges++
  }
  expect(nearChanges).toBeGreaterThan(20)
  expect(farChanges).toBe(0)
  await page.waitForTimeout(2000)
  const settled = await capture()
  expect(settled.pixels).toEqual(before.pixels)
})
