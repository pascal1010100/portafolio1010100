import { expect, test } from "@playwright/test"

test("permite buscar y abrir un proyecto", async ({ page }) => {
  await page.goto("/projects")

  await expect(page.getByRole("heading", { name: "Explore our projects." })).toBeVisible()
  await page.getByRole("searchbox", { name: "Search projects by name, category, or technology" }).fill("Open Narrative")
  await expect(page.getByRole("heading", { level: 2, name: "Open Narrative" })).toBeVisible()
  await expect(page.getByRole("heading", { level: 2, name: "Nativa Market" })).toHaveCount(0)

  await page.getByRole("heading", { name: "Open Narrative" }).click()
  await expect(page).toHaveURL(/\/projects\/open-narrative$/)
  await expect(page.getByRole("heading", { level: 1, name: "Open Narrative" })).toBeVisible()
  await page.locator("aside details > summary").click()
  await expect(page.getByRole("heading", { name: /Evidence links/i })).toBeVisible()
})

test("responde con 404 para un proyecto inexistente", async ({ page }) => {
  const response = await page.goto("/projects/caso-inexistente")

  expect(response?.status()).toBe(404)
  await expect(
    page.getByRole("heading", { name: "We couldn’t find that page." }),
  ).toBeVisible()
  await expect(page.getByRole("link", { name: "Back to home" })).toHaveAttribute("href", "/")
  await expect(page.getByRole("link", { name: "View projects" })).toHaveAttribute(
    "href",
    "/projects",
  )
})

test("expone nombres accesibles para buscar y abrir recursos", async ({ page }) => {
  await page.goto("/projects")

  await expect(page.getByRole("searchbox", { name: "Search projects by name, category, or technology" })).toBeVisible()

  const firstProject = page.locator("[class*='group']").filter({
    has: page.getByRole("heading", { name: "Mandalas Hostal" }),
  }).first()

  await expect(
    firstProject.getByRole("link", { name: "Open Mandalas Hostal repository" }),
  ).toBeVisible()
  await expect(
    firstProject.getByRole("link", { name: "Open Mandalas Hostal demo" }),
  ).toBeVisible()
})

test("mantiene el archivo dentro del recorrido público y ofrece un siguiente paso", async ({ page }) => {
  await page.goto("/projects")

  await expect(page.getByRole("banner").getByRole("link", { name: "Pascal.dev home" })).toHaveAttribute("href", "/")
  const navigation = page.getByRole("navigation", { name: "Primary navigation" })
  await expect(navigation.getByRole("link", { name: "Work" })).toHaveAttribute("aria-current", "page")
  await expect(page.getByRole("heading", { level: 1, name: "Explore our projects." })).toBeVisible()
  await expect(page.getByRole("contentinfo", { name: "Footer" })).toBeVisible()
  await expect(page.getByRole("link", { name: "Discuss a project" })).toHaveAttribute("href", "/#contact")
})

test("conecta el caso de estudio con el archivo, la portada y contacto", async ({ page }) => {
  await page.goto("/projects/nativa-market")

  await expect(page.getByRole("heading", { level: 1, name: "Nativa Market" })).toBeVisible()
  await expect(page.getByRole("link", { name: "Back to projects" })).toHaveAttribute("href", "/projects#project-nativa-market")
  await expect(page.getByRole("link", { name: "Browse all work" })).toHaveAttribute("href", "/projects")
  await expect(page.getByRole("link", { name: "Discuss a similar project" })).toHaveAttribute("href", "/#contact")
  await expect(page.getByRole("contentinfo", { name: "Footer" })).toBeVisible()
})

test("the client story leads and technical evidence stays optional on every screen", async ({ page }) => {
 for(const width of [320,390,768,1023,1280,1440]){
  await page.setViewportSize({width,height:900})
  await page.goto("/projects/nativa-market")
  const story=page.getByRole("region",{name:"Project story"})
  const details=page.getByRole("complementary",{name:"Project details"})
  await expect(story.getByRole("heading",{name:"The challenge"})).toBeVisible()
  await expect(story.locator("[data-journey-step]")).toHaveCount(3)
  await expect(details.locator("details")).not.toHaveAttribute("open","")
  const a=await story.boundingBox(),b=await details.boundingBox()
  expect(b!.y).toBeGreaterThanOrEqual(a!.y+a!.height-1)
  expect(await page.evaluate(()=>document.documentElement.scrollWidth<=document.documentElement.clientWidth)).toBe(true)
  await details.locator("summary").click()
  await expect(details.getByRole("heading",{name:"Evidence links and records"})).toBeVisible()
 }
})


test("explains each project in plain language and keeps technical details available", async ({ page }) => {
  for (const slug of ["mandalas-hostal", "nativa-market", "open-narrative", "not-your-money-laundry", "nomada-fantasma", "guateraw-travel", "taylor-warner-digital", "taller-caos", "simbiosis"]) {
    await page.goto("/projects/" + slug)
    await expect(page.getByRole("heading", { name: "The challenge", exact: true })).toBeVisible()
    await expect(page.locator("[data-journey-step]")).toHaveCount(3)
    await expect(page.getByRole("heading", { name: /What I built/ })).toBeVisible()
    const technical = page.getByRole("complementary",{name:"Project details"}).locator("details")
    await expect(technical).not.toHaveAttribute("open", "")
    await technical.locator("summary").click()
    await expect(technical.locator("li").first()).toBeVisible()
    await expect(page.getByRole("heading", { name: /What you can explore today/ })).toBeVisible()
  }
})


test("archive navigation and service filters work from the mobile homepage",async({page})=>{
  await page.setViewportSize({width:390,height:844})
  await page.goto("/")
  const link=page.getByRole("link",{name:/View all projects/})
  await link.scrollIntoViewIfNeeded()
  await expect(link).toBeVisible()
  expect((await link.boundingBox())!.height).toBeGreaterThanOrEqual(48)
  await link.click()
  await expect(page).toHaveURL(/\/projects$/)
  await page.getByRole("button",{name:"AI Integration",exact:true}).click()
  await expect(page.getByRole("heading",{name:"Open Narrative",exact:true})).toBeVisible()
  await expect(page.getByRole("heading",{name:"Mandalas Hostal",exact:true})).toHaveCount(0)
  await page.getByRole("button",{name:"All",exact:true}).click()
  await expect(page.getByRole("tablist",{name:"Project index"}).getByRole("tab")).toHaveCount(9)
  await expect(page.locator("[data-archive-stage]")).toHaveCount(1)
  await expect(page.getByRole("navigation",{name:"Primary navigation"}).getByRole("link",{name:"Services"})).toHaveAttribute("href","/#expertise")
  expect(await page.evaluate(()=>document.documentElement.scrollWidth<=document.documentElement.clientWidth)).toBe(true)
})


test("archive uses one interactive project stage and supports keyboard navigation",async({page})=>{
  await page.emulateMedia({reducedMotion:"reduce"})
  for(const width of [320,390,1440]){
    await page.setViewportSize({width,height:900})
    await page.goto("/projects")
    const index=page.getByRole("tablist",{name:"Project index"})
    await expect(index.getByRole("tab")).toHaveCount(9)
    await index.getByRole("tab",{name:"Mandalas Hostal"}).press("ArrowRight")
    await expect(index.getByRole("tab",{name:"Taylor Warner Digital"})).toBeFocused()
    await expect(page.locator("[data-archive-stage]")).toHaveAttribute("data-project","taylor-warner-digital")
    await expect(page.getByRole("img",{name:/Taylor Warner Digital current services/})).toBeVisible()
    await page.getByRole("button",{name:"Next project"}).click()
    await expect(page.locator("[data-archive-stage]")).toHaveAttribute("data-project","taller-caos")
    await expect(page.locator("[data-archive-stage]")).toHaveCount(1)
    expect(await page.evaluate(()=>document.documentElement.scrollWidth<=document.documentElement.clientWidth)).toBe(true)
  }
})


test("gallery preserves its scene and uses the selected project's visual palette",async({page})=>{
 await page.emulateMedia({reducedMotion:"no-preference"})
 await page.setViewportSize({width:1440,height:900})
 await page.goto("/projects")
 const stage=page.locator("[data-archive-stage]")
 const camera=stage.locator("[data-archive-camera]")
 const field=stage.locator("[data-archive-light]")
 const before=await field.evaluate(el=>getComputedStyle(el).backgroundColor)
 await page.getByRole("tab",{name:"Simbiosis",exact:true}).click()
 await expect(stage).toHaveAttribute("data-project","simbiosis")
 await expect(stage.getByRole("img",{name:/Simbiosis website hero/})).toBeVisible()
 await expect.poll(()=>field.evaluate(el=>getComputedStyle(el).backgroundColor)).not.toBe(before)
 await expect(stage.locator('[data-cover-active="true"]')).toHaveCount(1)
 await expect(stage.locator('[data-cover-active="false"]')).toHaveCount(0,{timeout:2000})
 await camera.hover({position:{x:20,y:20}})
 await expect.poll(()=>camera.evaluate(el=>el.style.transform)).toContain("rotateY")
 await page.emulateMedia({reducedMotion:"reduce"})
 await page.reload()
 await expect(stage.locator('[data-cover-active="true"]')).toHaveCount(1)
 await expect(stage.locator('[data-cover-active="false"]')).toHaveCount(0)
})


test("touch gestures navigate projects without opening a case or consuming vertical scroll",async({browser})=>{
 const context=await browser.newContext({viewport:{width:390,height:844},hasTouch:true,isMobile:true,reducedMotion:"reduce"})
 const page=await context.newPage()
 try{
  await page.goto("/projects")
  const stage=page.locator("[data-archive-stage]"),surface=stage.locator("[data-archive-gesture]")
  const camera=stage.locator("[data-archive-camera]")
  await expect(surface).toHaveCSS("touch-action","pan-y")
  const before=await camera.boundingBox()
  const pointer={pointerType:"touch",pointerId:1,isPrimary:true,bubbles:true}
  await surface.dispatchEvent("pointerdown",{...pointer,clientX:280,clientY:220})
  await surface.dispatchEvent("pointerup",{...pointer,clientX:100,clientY:228})
  await expect(stage).toHaveAttribute("data-project","taylor-warner-digital")
  await stage.getByRole("link",{name:"Explore Taylor Warner Digital"}).dispatchEvent("click",{bubbles:true,cancelable:true,detail:1})
  await expect(page).toHaveURL(/\/projects$/)
  const after=await camera.boundingBox()
  expect(Math.abs(after!.height-before!.height)).toBeLessThanOrEqual(1)
  await surface.dispatchEvent("pointerdown",{...pointer,clientX:130,clientY:120})
  await surface.dispatchEvent("pointerup",{...pointer,clientX:144,clientY:260})
  await expect(stage).toHaveAttribute("data-project","taylor-warner-digital")
  await surface.dispatchEvent("pointerdown",{...pointer,clientX:90,clientY:220})
  await surface.dispatchEvent("pointerup",{...pointer,clientX:265,clientY:215})
  await expect(stage).toHaveAttribute("data-project","mandalas-hostal")
 }finally{await context.close()}
})


test("case studies share the gallery visual language and preserve the full project image",async({page})=>{
 for(const width of [390,1440]){
  await page.setViewportSize({width,height:900})
  await page.goto("/projects/simbiosis")
  const cover=page.locator("[data-case-cover]")
  await expect(cover.getByRole("img",{name:/Simbiosis website hero/})).toHaveCSS("object-fit","contain")
  await expect(page.getByRole("heading",{level:1,name:"Simbiosis"})).toBeVisible()
  expect(await page.evaluate(()=>document.documentElement.scrollWidth<=document.documentElement.clientWidth)).toBe(true)
 }
})


test("case navigation follows the gallery sequence and returns to the selected project",async({page})=>{
 await page.goto("/projects#project-simbiosis")
 const stage=page.locator("[data-archive-stage]")
 await expect(stage).toHaveAttribute("data-project","simbiosis")
 await stage.getByRole("link",{name:"View project",exact:true}).click()
 await expect(page).toHaveURL(/\/projects\/simbiosis$/)
 await expect(page.getByRole("link",{name:/Nómada Fantasma/})).toHaveAttribute("href","/projects/nomada-fantasma")
 await page.getByRole("link",{name:"Back to projects"}).click()
 await expect(page).toHaveURL(/\/projects#project-simbiosis$/)
 await expect(stage).toHaveAttribute("data-project","simbiosis")
 await expect(page.getByRole("tab",{name:"Simbiosis",exact:true})).toHaveAttribute("aria-selected","true")
})


test("project cover navigation progressively enhances the native transition and respects reduced motion",async({page})=>{
 await page.setViewportSize({width:1440,height:900})
 await page.emulateMedia({reducedMotion:"no-preference"})
 await page.addInitScript(()=>{
   const root=document as Document & {startViewTransition?: (callback:()=>Promise<void>)=>ViewTransition}
   const native=root.startViewTransition?.bind(root)
   if(native)root.startViewTransition=(callback)=>{document.documentElement.dataset.nativeTransitionUsed="true";return native(callback)}
 })
 await page.goto("/projects#project-simbiosis")
 const stage=page.locator("[data-archive-stage]")
 await expect(stage).toHaveAttribute("data-project","simbiosis")
 const supported=await page.evaluate(()=>typeof document.startViewTransition==="function")
 await stage.getByRole("link",{name:"View project",exact:true}).click()
 await expect(page).toHaveURL(/\/projects\/simbiosis$/)
 await expect(page.locator("[data-case-cover]")).toHaveAttribute("data-project-cover","simbiosis")
 if(supported)await expect(page.locator("html")).toHaveAttribute("data-native-transition-used","true")
 await expect(page.locator("html")).not.toHaveAttribute("data-project-transition","true",{timeout:3500})
 await page.emulateMedia({reducedMotion:"reduce"})
 await page.evaluate(()=>delete document.documentElement.dataset.nativeTransitionUsed)
 await page.getByRole("link",{name:"Back to projects"}).click()
 await expect(stage).toHaveAttribute("data-project","simbiosis")
 await expect(page.locator("html")).not.toHaveAttribute("data-native-transition-used","true")
})


test("each interactive case journey changes its illustrative scene without navigating",async({page})=>{
 await page.emulateMedia({reducedMotion:"reduce"})
 for(const [slug,type] of [["simbiosis","network"],["mandalas-hostal","stay"],["taller-caos","matter"],["open-narrative","editor"],["nativa-market","store"],["not-your-money-laundry","request"],["taylor-warner-digital","services"]]){
  await page.goto("/projects/"+slug,{waitUntil:"domcontentloaded"})
  const journey=page.locator("[data-case-journey]"),scene=journey.locator("[data-case-scene]")
  await expect(scene).toHaveAttribute("data-case-scene",type)
  await expect(scene).toHaveAttribute("data-scene-step","0")
  const buttons=journey.getByRole("button")
  await buttons.nth(2).click()
  await expect(buttons.nth(2)).toHaveAttribute("aria-pressed","true")
  await expect(scene).toHaveAttribute("data-scene-step","2")
  await expect(page).toHaveURL(new RegExp("/projects/"+slug+"$"))
  await buttons.nth(0).click()
  await expect(scene).toHaveAttribute("data-scene-step","0")
 }
})


test("curated case galleries expose real additional screenshots in a single stage",async({page})=>{
 await page.emulateMedia({reducedMotion:"reduce"})
 for(const [slug,label,alt] of [["simbiosis","Solutions",/Simbiosis website section/],["taller-caos","Creative process",/Taller Caos website section/]] as const){
  await page.goto("/projects/"+slug)
  const gallery=page.locator("[data-case-gallery]")
  await gallery.getByRole("button",{name:label,exact:true}).click()
  await expect(gallery.getByRole("button",{name:label,exact:true})).toHaveAttribute("aria-pressed","true")
  await expect(gallery.getByRole("img",{name:alt})).toBeVisible()
  await expect(gallery.locator("[data-case-cover]")).toHaveCount(1)
  await gallery.getByRole("button",{name:"Overview",exact:true}).click()
  await expect(gallery.locator("[data-case-cover]")).toHaveAttribute("data-view","0")
 }
})


test("Simbiosis pilot exposes real device captures and preserves the shared product stage",async({page})=>{
 await page.emulateMedia({reducedMotion:"reduce"})
 for(const width of [390,1440]){
  await page.setViewportSize({width,height:900})
  await page.goto("/projects/simbiosis",{waitUntil:"domcontentloaded"})
  await expect(page.locator("[data-case-pilot]")).toHaveAttribute("data-case-pilot","simbiosis")
  const gallery=page.locator("[data-case-gallery]"),stage=gallery.locator("[data-case-cover]")
  await expect(stage).toHaveAttribute("data-device",width===390?"mobile":"desktop")
  await gallery.getByRole("button",{name:"Mobile",exact:true}).click()
  await expect(stage).toHaveAttribute("data-device","mobile")
  const mobile=gallery.getByRole("img",{name:"Simbiosis website hero on a mobile screen"})
  await expect(mobile).toBeVisible()
  expect(await mobile.evaluate(async image=>{await (image as HTMLImageElement).decode();return (image as HTMLImageElement).naturalWidth>0})).toBe(true)
  await gallery.getByRole("button",{name:"Solutions",exact:true}).click()
  await expect(gallery.getByRole("img",{name:"Simbiosis website solutions section on a mobile screen"})).toBeVisible()
  await gallery.getByRole("button",{name:"Desktop",exact:true}).click()
  await expect(stage).toHaveAttribute("data-device","desktop")
  await expect(gallery.getByRole("img",{name:/Simbiosis website section presenting/})).toBeVisible()
  await gallery.getByRole("button",{name:"Overview",exact:true}).click()
  await expect(stage).toHaveAttribute("data-device","desktop")
  await expect(gallery.getByRole("img",{name:/Simbiosis website hero with its/})).toBeVisible()
  expect(await page.evaluate(()=>document.documentElement.scrollWidth<=document.documentElement.clientWidth)).toBe(true)
 }
})
