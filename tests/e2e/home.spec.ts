import { expect, test } from "@playwright/test"

test("permite saltar la navegación con teclado", async ({ page }) => {
  await page.goto("/")

  await page.keyboard.press("Tab")
  const skipLink = page.getByRole("link", { name: "Skip to main content" })
  await expect(skipLink).toBeFocused()
  await skipLink.press("Enter")
  await expect(page.locator("#main-content")).toBeFocused()
})


test("comunica campos obligatorios e instrucciones del formulario", async ({ page }) => {
  await page.goto("/#contact")

  const name = page.getByRole("textbox", { name: /Name.*required/ })
  const context = page.getByRole("textbox", {
    name: /Tell me about the problem.*required/,
  })

  await expect(name).toHaveAttribute("required", "")
  await expect(name).toHaveAccessibleDescription("Enter at least 2 characters.")
  await expect(context).toHaveAttribute("required", "")
  await expect(context).toHaveAccessibleDescription(
    /Enter at least 10 characters.*Nothing is sent automatically/,
  )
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

  await page.goto("/")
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
  await page.goto("/")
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


test("preserves responsive composition and usable touch targets", async ({ page }, testInfo) => {
  for (const viewport of [{width:320,height:568},{width:390,height:844},{width:768,height:1024},{width:844,height:390},{width:1023,height:768},{width:1024,height:768},{width:1440,height:900}]) {
    await page.setViewportSize(viewport)
    await page.goto("/")
    await expect(page.getByRole("heading", {level:1})).toBeVisible()
    await expect(page.locator("canvas")).toBeVisible({timeout:20000})
    const dimensions = await page.evaluate(() => ({
      width:document.documentElement.clientWidth,
      scroll:document.documentElement.scrollWidth,
      ratio:document.querySelector("canvas")!.width / document.querySelector("canvas")!.height
    }))
    expect(dimensions.scroll).toBeLessThanOrEqual(dimensions.width)
    expect(dimensions.ratio).toBeCloseTo(1.6)
    for (const target of [page.getByRole("link",{name:"pascal.dev"}),page.getByRole("link",{name:"Contact",exact:true}),page.getByRole("link",{name:"Explore selected work"}),page.locator("#services a").first()]) {
      const box=await target.boundingBox()
      expect(box!.height).toBeGreaterThanOrEqual(44)
      expect(box!.width).toBeGreaterThanOrEqual(44)
    }
    if(viewport.width===390||viewport.width===1440) {
      for (const section of ["#main-content", "#expertise", "#selected-work article", "#contact"]) {
        await page.locator(section).first().scrollIntoViewIfNeeded()
        await testInfo.attach("home-"+viewport.width+"-"+section.replace(/[^a-z]/g,""),{body:await page.screenshot(),contentType:"image/png"})
      }
    }
  }
})

test("honors initial reduced motion without continuous draws", async ({page}) => {
  await page.emulateMedia({reducedMotion:"reduce"})
  await page.addInitScript(()=>{
    const original=WebGLRenderingContext.prototype.drawArrays
    let count=0
    Object.defineProperty(window,"__drawCount",{get:()=>count})
    WebGLRenderingContext.prototype.drawArrays=function(...args:Parameters<typeof original>){count++;return original.apply(this,args)}
  })
  await page.goto("/")
  await expect(page.getByRole("button",{name:"Play motion"})).toBeVisible({timeout:20000})
  const draws=()=>page.evaluate(()=>Reflect.get(window,"__drawCount") as number)
  const count=await draws()
  expect(count).toBeGreaterThan(0)
  await page.waitForTimeout(800)
  expect(await draws()).toBe(count)
  expect(await page.evaluate(()=>getComputedStyle(document.documentElement).scrollBehavior)).toBe("auto")
})

test("suspends draws on simulated visibility and live reduced motion", async ({page})=>{
  await page.emulateMedia({reducedMotion:"no-preference"})
  await page.addInitScript(()=>{
    const original=WebGLRenderingContext.prototype.drawArrays
    let count=0
    Object.defineProperty(window,"__drawCount",{get:()=>count})
    WebGLRenderingContext.prototype.drawArrays=function(...args:Parameters<typeof original>){count++;return original.apply(this,args)}
  })
  await page.goto("/")
  await expect(page.getByRole("button",{name:"Pause motion"})).toBeVisible({timeout:20000})
  const draws=()=>page.evaluate(()=>Reflect.get(window,"__drawCount") as number)
  const visibility=async(hidden:boolean)=>page.evaluate(value=>{
    Object.defineProperty(document,"hidden",{configurable:true,get:()=>value})
    document.dispatchEvent(new Event("visibilitychange"))
  },hidden)
  await visibility(true)
  await page.waitForTimeout(300)
  const paused=await draws()
  await page.waitForTimeout(800)
  expect(await draws()).toBe(paused)
  await visibility(false)
  await expect.poll(draws,{timeout:10000}).toBeGreaterThan(paused)
  await page.emulateMedia({reducedMotion:"reduce"})
  await expect(page.getByRole("button",{name:"Play motion"})).toBeVisible()
  await page.waitForTimeout(300)
  const reduced=await draws()
  await page.waitForTimeout(800)
  expect(await draws()).toBe(reduced)
})

test("gives the mobile hero a visible visual stage without hiding the business message", async ({page}) => {
  await page.setViewportSize({width:390,height:844})
  await page.goto("/")
  const hero = page.locator("[data-continuum-surface]")
  const canvas = hero.locator("canvas")
  await expect(canvas).toBeVisible({timeout:20000})
  const bounds = await canvas.boundingBox()
  const surface = await hero.boundingBox()
  expect(bounds!.height).toBeGreaterThan(240)
  expect(bounds!.height).toBeLessThan(surface!.height * .6)
  await expect(page.getByRole("link",{name:/Tell us your idea/})).toBeInViewport()
  await expect(page.getByRole("heading",{level:1})).toBeInViewport()
})
