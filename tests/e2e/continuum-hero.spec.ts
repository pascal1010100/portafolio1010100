import { expect, test } from "@playwright/test"

const route = "/lab/continuum-hero"

test("connects Continuum, selected projects, and contact without leaving the preview", async ({ page }, testInfo) => {
  await page.setViewportSize({ width: 1440, height: 900 })
  await page.goto(route)

  await expect(page.getByRole("heading", { level: 1 })).toContainText("Technology that works for your business")
  await expect(page.locator('meta[name="robots"]')).toHaveAttribute("content", /noindex/)

  const navigation = page.getByRole("navigation", { name: "Main navigation" })
  await expect(navigation.getByRole("link", { name: "Work" })).toHaveAttribute("href", "#selected-work")
  await expect(navigation.getByRole("link", { name: /Contact/ })).toHaveAttribute("href", "#contact")
  await expect(page.getByRole("link", { name: "pascal.dev" })).toHaveAttribute("href", "#top")

  const work = page.locator("#selected-work")
  await expect(work.locator("article")).toHaveCount(3)
  await expect(work.locator("h3")).toHaveText(["Mandalas Hostal", "Nativa Market", "Open Narrative"])
  await expect(page.getByRole("link", { name: /Explore projects/ })).toHaveAttribute("href", "#selected-work")
  for (const name of ["Chat on WhatsApp", "+502 4290 0009"]) {
    const link = page.locator("#contact").getByRole("link", { name, exact: true })
    await expect(link).toBeVisible()
    await expect(link).toHaveAttribute("href", "https://wa.me/50242900009")
  }

  await navigation.getByRole("link", { name: /Contact/ }).click()
  await expect(page).toHaveURL(/#contact$/)
  await expect(page.getByRole("heading", { name: /Let's talk about your idea/ })).toBeVisible()
  await testInfo.attach("continuum-desktop", { body: await page.screenshot({ fullPage: true }), contentType: "image/png" })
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
  await testInfo.attach("continuum-mobile", { body: await page.screenshot({ fullPage: true }), contentType: "image/png" })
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
  await expect(page.getByRole("link", { name: /Explore projects/ })).toBeVisible()
  await expect(page.locator("canvas")).toHaveCSS("visibility", "hidden")
  await expect(page.locator("body")).not.toContainText("Application error")
})

test("stops WebGL draws when paused and resumes on demand", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "no-preference" })
  await page.addInitScript(() => {
    const original = WebGLRenderingContext.prototype.drawArrays
    const indexed = WebGLRenderingContext.prototype.drawElements
    const metrics = { draws: 0 }
    Object.defineProperty(window, "__continuumMetrics", { value: metrics })
    WebGLRenderingContext.prototype.drawArrays = function (...args: Parameters<typeof original>) {
      metrics.draws++
      return original.apply(this, args)
    }
    WebGLRenderingContext.prototype.drawElements = function (...args: Parameters<typeof indexed>) {
      metrics.draws++
      return indexed.apply(this, args)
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
