import { expect, test } from "@playwright/test"

const route = "/lab/continuum-hero"

test("connects Continuum, selected projects, and contact without leaving the preview", async ({ page }, testInfo) => {
  await page.setViewportSize({ width: 1440, height: 900 })
  await page.goto(route)

  await expect(page.getByRole("heading", { level: 1 })).toContainText("Websites and digital tools for your business")
  await expect(page.locator('meta[name="robots"]')).toHaveAttribute("content", /noindex/)

  const navigation = page.getByRole("navigation", { name: "Main navigation" })
  await expect(navigation.getByRole("link", { name: "Work" })).toHaveAttribute("href", "#selected-work")
  await expect(navigation.getByRole("link", { name: /Contact/ })).toHaveAttribute("href", "#contact")
  await expect(page.getByRole("link", { name: "pascal.dev" })).toHaveAttribute("href", "#top")

  const work = page.locator("#selected-work")
  await expect(work.locator("article")).toHaveCount(3)
  await expect(work.locator("h3")).toHaveText(["Mandalas Hostal", "Nativa Market", "Open Narrative"])
  await expect(page.getByRole("link", { name: /Explore selected work/ })).toHaveAttribute("href", "#selected-work")
  for (const name of ["Start a conversation", "+502 4290 0009"]) {
    const link = page.locator("#contact").getByRole("link", { name, exact: true })
    await expect(link).toBeVisible()
    await expect(link).toHaveAttribute("href", "https://wa.me/50242900009")
  }

  await navigation.getByRole("link", { name: /Contact/ }).click()
  await expect(page).toHaveURL(/#contact$/)
  await expect(page.getByRole("heading", { name: /Tell us about your business/ })).toBeVisible()
  for (const section of ["#main-content", "#expertise", "#selected-work article", "#contact"]) {
    await page.locator(section).first().scrollIntoViewIfNeeded()
    await testInfo.attach("continuum-desktop-" + section.replace(/[^a-z]/g, ""), { body: await page.screenshot(), contentType: "image/png" })
  }
})

test("preserves a readable layout without horizontal overflow on compact screens", async ({ page }, testInfo) => {
  for (const viewport of [
    { width: 320, height: 568 },
    { width: 390, height: 844 },
    { width: 768, height: 1024 },
  ]) {
    await page.setViewportSize(viewport)
    await page.goto(route)

    const dimensions = await page.evaluate(() => ({
      clientWidth: document.documentElement.clientWidth,
      scrollWidth: document.documentElement.scrollWidth,
    }))
    expect(dimensions.scrollWidth).toBeLessThanOrEqual(dimensions.clientWidth + 1)
    await expect(page.getByRole("heading", { level: 1 })).toBeVisible()
    await expect(page.locator("#selected-work article")).toHaveCount(3)
    await expect(page.locator("#contact")).toBeAttached()
  }
  await page.setViewportSize({ width: 390, height: 844 })
  await page.goto(route)
  for (const section of ["#main-content", "#expertise", "#selected-work article", "#contact"]) {
    await page.locator(section).first().scrollIntoViewIfNeeded()
    await testInfo.attach("continuum-mobile-" + section.replace(/[^a-z]/g, ""), { body: await page.screenshot(), contentType: "image/png" })
  }
})

test("keeps content and actions accessible when WebGL is unavailable", async ({ page }) => {
  await page.addInitScript(() => {
    const original = HTMLCanvasElement.prototype.getContext
    HTMLCanvasElement.prototype.getContext = function getContext(
      this: HTMLCanvasElement,
      contextId: string,
      ...args: unknown[]
    ) {
      if (contextId === "webgl" || contextId === "webgl2") return null
      return original.call(this, contextId, ...args)
    } as typeof HTMLCanvasElement.prototype.getContext
  })

  await page.goto(route)
  await expect(page.getByRole("heading", { level: 1 })).toBeVisible()
  await expect(page.getByRole("link", { name: /Explore selected work/ })).toBeVisible()
  await expect(page.locator("canvas")).toHaveCSS("visibility", "hidden")
  await expect(page.locator("body")).not.toContainText("Application error")
})

test("stops WebGL draws when paused and resumes on demand", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "no-preference" })
  await page.addInitScript(() => {
    const original = WebGLRenderingContext.prototype.drawArrays
    const metrics = { draws: 0 }
    Object.defineProperty(window, "__continuumMetrics", { value: metrics })
    WebGLRenderingContext.prototype.drawArrays = function (...args: Parameters<typeof original>) {
      metrics.draws++
      return original.apply(this, args)
    }
  })
  await page.goto(route)
  const pause = page.getByRole("button", { name: "Pause motion" })
  await expect(pause).toBeVisible({ timeout: 20000 })
  const draws = () => page.evaluate(() => (window as unknown as { __continuumMetrics: { draws: number } }).__continuumMetrics.draws)
  await pause.click()
  await expect(page.getByRole("button", { name: "Play motion" })).toBeVisible()
  await page.waitForTimeout(300)
  const paused = await draws()
  await page.waitForTimeout(500)
  expect(await draws()).toBe(paused)
  await page.getByRole("button", { name: "Play motion" }).click()
  await expect.poll(draws, { timeout: 10000 }).toBeGreaterThan(paused)
  await page.locator("#contact").scrollIntoViewIfNeeded()
  await page.waitForTimeout(1500)
  const offscreen = await draws()
  await page.waitForTimeout(500)
  expect(await draws()).toBe(offscreen)
  await page.locator("h1").scrollIntoViewIfNeeded()
  await expect.poll(draws, { timeout: 10000 }).toBeGreaterThan(offscreen)
})

test("responds to a pointer and scroll through the existing WebGL scene", async ({ page }) => {
  await page.setViewportSize({ width: 1200, height: 800 })
  await page.emulateMedia({ reducedMotion: "no-preference" })
  await page.addInitScript(() => {
    const original = WebGLRenderingContext.prototype.uniform4f
    const metrics = { strength: 0, progress: 0 }
    Object.defineProperty(window, "__continuumGesture", { value: metrics })
    WebGLRenderingContext.prototype.uniform4f = function (...args: Parameters<typeof original>) {
      metrics.strength = args[3]
      metrics.progress = args[4]
      return original.apply(this, args)
    }
  })
  await page.goto(route)
  await expect(page.getByRole("button", { name: "Pause motion" })).toBeVisible({ timeout: 20000 })
  const gesture = () => page.evaluate(() => (window as unknown as { __continuumGesture: { strength: number; progress: number } }).__continuumGesture)
  await page.mouse.move(950, 380)
  await expect.poll(async () => (await gesture()).strength).toBeGreaterThan(0.3)
  await page.evaluate(() => window.scrollTo({ top: 300, behavior: "instant" }))
  await expect.poll(async () => (await gesture()).progress).toBeGreaterThan(0.15)
  await page.getByRole("button", { name: "Pause motion" }).click()
  await expect(page.getByRole("button", { name: "Play motion" })).toBeVisible()
})

test("reduced motion keeps the interaction still by default", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "reduce" })
  await page.goto(route)
  await expect(page.getByRole("button", { name: "Play motion" })).toBeVisible({ timeout: 20000 })
  await page.mouse.move(700, 300)
  await expect(page.getByRole("button", { name: "Play motion" })).toBeVisible()
})

test("exhibits three full-width project chapters with accessible case-study links", async ({ page }) => {
  await page.setViewportSize({ width: 1440, height: 900 })
  await page.goto(route)
  const chapters = page.locator("[data-gallery-chapter]")
  await expect(chapters).toHaveCount(3)
  const first = chapters.first()
  await first.scrollIntoViewIfNeeded()
  const geometry = await first.boundingBox()
  expect(geometry?.width ?? 0).toBeGreaterThan(1300)
  await expect(first.getByRole("link", { name: "View Mandalas Hostal case study" })).toHaveAttribute("href", "/projects/mandalas-hostal")
  await page.emulateMedia({ reducedMotion: "reduce" })
  await expect(first.locator("div").first()).toHaveCSS("position", "static")
})
