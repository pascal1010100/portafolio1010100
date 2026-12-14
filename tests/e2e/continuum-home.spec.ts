import { expect, test } from "@playwright/test"

test("publishes Continuum at the indexable homepage", async ({ page }) => {
  await page.goto("/")
  await expect(page.getByRole("heading", { level: 1 })).toContainText("Websites and software for your business")
  await expect(page.locator('meta[name="robots"]')).toHaveAttribute("content", /^index,\s*follow/)
  await expect(page.locator("#selected-work article")).toHaveCount(5)
  await expect(page.getByRole("link", { name: /View all projects/ })).toHaveAttribute("href", "/projects")
  await expect(page.getByRole("navigation", { name: "Main navigation" }).getByRole("link", { name: /Contact/ })).toHaveAttribute("href", "#contact")
  await expect(page.locator("#contact form")).toBeVisible()
  await page.goto("/projects")
  await expect(page.getByRole("heading", { level: 1 })).toBeVisible()
})

test("prepares an inquiry without sending it automatically", async ({ page }) => {
  await page.addInitScript(() => {
    window.open = () => null
  })
  await page.goto("/")
  await page.locator("#contact-name").fill("Example Visitor")
  await page.locator("#contact-project").fill("Website")
  await page.locator("#contact-message").fill("I would like to discuss a new website.")
  await page.getByRole("button", { name: "Continue to WhatsApp" }).click()
  const link = page.getByRole("link", { name: "Open the prepared message directly" })
  await expect(link).toBeVisible()
  const href = await link.getAttribute("href")
  expect(href).toContain("https://wa.me/50242900009?text=")
  expect(decodeURIComponent(href ?? "")).toContain("Name: Example Visitor")
})


test("makes the services and next step clear to business visitors", async ({ page }) => {
  await page.goto("/")
  await expect(page.getByRole("link", { name: "Let's talk" })).toHaveAttribute("href", "#contact")
  for (const [tab,name] of [["Websites","Reach more customers"],["Applications","Bring your idea to life"],["Automation","Simplify your business"],["AI Integration","Bring intelligence to your business"]]) {
    await page.getByRole("tab", {name:tab}).click()
    await expect(page.getByRole("heading", { name, exact: true })).toBeVisible()
  }
})


test("presents needs before examples and a clear path to contact", async ({ page }) => {
  await page.goto("/")
  const sections = await page.locator("main#top > div > section[id]").evaluateAll(nodes => nodes.map(node => node.id))
  const sequence = ["expertise", "selected-work", "philosophy", "contact"]
  expect(sections.filter(id => sequence.includes(id))).toEqual(sequence)
  await expect(page.getByRole("link", { name: /Scroll to explore/i })).toHaveAttribute("href", "#expertise")
  await expect(page.locator("#philosophy li h3")).toHaveText(["Talk", "Build", "Launch"])
})


test("keeps the connected visual journey readable and honors reduced motion", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "reduce" })
  for (const width of [320, 390, 1440]) {
    await page.setViewportSize({ width, height: 844 })
    await page.goto("/")
    const stages = page.locator("[data-service-geometry]")
    await expect(stages).toHaveCount(1)
    await expect(stages.first()).toBeVisible()
    const visual = page.locator("#selected-work article").first().locator("img")
    await expect(visual).toBeVisible()
    await expect(page.locator("[data-project-visual]").first()).toHaveCSS("animation-name", "none")
    await expect(page.locator("[data-journey-progress]")).toHaveCSS("animation-name", "none")
    await expect(page.locator("#contact form")).toBeVisible()
    const overflow = await page.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth)
    expect(overflow).toBeLessThanOrEqual(1)
  }
})


test("transitions the persistent semantic stage and supports keyboard", async ({page})=>{
  await page.goto("/#services")
  const geometry=page.locator("[data-service-geometry]")
  await expect(geometry).toBeVisible()
  await expect(geometry.locator("[data-service-scene=websites]")).toHaveAttribute("data-selected","true")
  await page.getByRole("tab",{name:"Applications"}).click()
  await expect(page.getByRole("tab",{name:"Applications"})).toHaveAttribute("aria-selected","true")
  await expect(geometry.locator("[data-service-scene=applications]")).toHaveAttribute("data-selected","true")
  await expect(geometry).toHaveCount(1)
  await page.getByRole("tab",{name:"Applications"}).press("ArrowRight")
  await expect(page.getByRole("tab",{name:"Automation"})).toBeFocused()
  await expect(page.getByRole("heading",{name:"Simplify your business",exact:true})).toBeVisible()
  await page.getByRole("tab",{name:"Automation"}).press("Home")
  await expect(page.getByRole("tab",{name:"Websites"})).toHaveAttribute("aria-selected","true")
})


test("responds to pointer movement without changing the selected service", async ({page})=>{
  await page.emulateMedia({reducedMotion:"no-preference"})
  await page.goto("/#services")
  const visual=page.locator("[data-service-visual]")
  await visual.scrollIntoViewIfNeeded()
  const camera=visual.locator("[data-service-camera]")
  const before=await camera.getAttribute("style")
  const box=await visual.boundingBox()
  expect(box).not.toBeNull()
  await page.mouse.move(box!.x+box!.width*.82,box!.y+box!.height*.28)
  await expect.poll(()=>camera.getAttribute("style")).not.toBe(before)
  await expect(page.getByRole("tab",{name:"Websites"})).toHaveAttribute("aria-selected","true")
})


test("service changes preserve the stage height on mobile and desktop", async ({page})=>{
  await page.emulateMedia({reducedMotion:"reduce"})
  for(const width of [320,390,1440]){
    await page.setViewportSize({width,height:844})
    await page.goto("/#services")
    const stage=page.locator("#services")
    const height=(await stage.boundingBox())!.height
    for(const name of ["Applications","Automation","AI Integration","Websites"]){
      await page.getByRole("tab",{name}).click()
      await expect(page.locator("#services").getByRole("tabpanel")).toHaveCount(1)
      expect(Math.abs((await stage.boundingBox())!.height-height)).toBeLessThanOrEqual(1)
    }
  }
})


test("shares clear button feedback without changing the native action",async({page})=>{
  await page.emulateMedia({reducedMotion:"no-preference"})
  await page.goto("/")
  const primary=page.getByRole("link",{name:"Explore projects"})
  const secondary=page.getByRole("link",{name:"Let's talk"})
  await expect(primary).toHaveAttribute("data-continuum-action","primary")
  await expect(secondary).toHaveAttribute("data-continuum-action","secondary")
  await primary.focus()
  await expect(primary).toHaveCSS("outline-style","solid")
  await expect(primary).toHaveAttribute("href","#selected-work")
  await page.getByRole("tab",{name:"Applications"}).click()
  await expect(page.getByRole("tab",{name:"Applications"})).toHaveAttribute("aria-selected","true")
  await expect(page.locator("[data-service-geometry]")).toHaveCount(1)
  await expect(page.getByRole("button",{name:"Continue to WhatsApp"})).toHaveAttribute("data-continuum-action","primary")
})


test("one motion control governs both chapters without disabling the services",async({page})=>{
  await page.emulateMedia({reducedMotion:"no-preference"})
  await page.goto("/")
  await page.getByRole("button",{name:"Pause motion"}).click()
  await expect(page.locator("main#top")).toHaveAttribute("data-experience-motion","still")
  await page.getByRole("tab",{name:"Applications"}).click()
  await expect(page.getByRole("heading",{name:"Bring your idea to life",exact:true})).toBeVisible()
  await expect(page.locator("[data-journey-progress]")).toHaveCSS("animation-name","none")
  await page.getByRole("button",{name:"Play motion"}).click()
  await expect(page.locator("main#top")).toHaveAttribute("data-experience-motion","live")
})


test("featured projects share a stable stage with keyboard and direct case links",async({page})=>{
  await page.emulateMedia({reducedMotion:"reduce"})
  for(const width of [320,390,1440]){
    await page.setViewportSize({width,height:844})
    await page.goto("/#selected-work")
    const work=page.locator("#selected-work")
    const stage=work.locator("[data-project-stage]")
    const height=(await stage.boundingBox())!.height
    for(const [name,slug] of [["Nativa Market","nativa-market"],["Open Narrative","open-narrative"],["Mandalas Hostal","mandalas-hostal"]]){
      await work.getByRole("tab",{name,exact:true}).click()
      const panel=work.getByRole("tabpanel")
      await expect(panel).toHaveCount(1)
      await expect(panel.getByRole("heading",{name,exact:true})).toBeVisible()
      await expect(panel.getByRole("link",{name:"View project"})).toHaveAttribute("href","/projects/"+slug)
      await expect(panel.locator("[data-project-story] dt")).toHaveText(["The need","What I built","What it enables"])
      await expect(panel.locator("[data-project-journey] li")).toHaveCount(3)
      if(slug==="open-narrative")await expect(panel.getByRole("link",{name:"Visit website"})).toHaveCount(0)
      else await expect(panel.getByRole("link",{name:slug==="nativa-market"?"Explore demo":"Visit website"})).toHaveAttribute("href",/^https:\/\//)
      expect(Math.abs((await stage.boundingBox())!.height-height)).toBeLessThanOrEqual(1)
    }
    await work.getByRole("tab",{name:"Mandalas Hostal"}).press("ArrowRight")
    await expect(work.getByRole("tab",{name:"Nativa Market"})).toBeFocused()
  }
})


test("keeps a single chapter navigation in reach throughout the journey",async({page})=>{
  await page.setViewportSize({width:390,height:844})
  await page.emulateMedia({reducedMotion:"reduce"})
  await page.goto("/")
  const nav=page.getByRole("navigation",{name:"Main navigation"})
  await expect(nav).toHaveCount(1)
  for(const [label,id] of [["Services","expertise"],["Work","selected-work"],["Contact","contact"]]){
    const link=nav.getByRole("link",{name:label,exact:true})
    await link.click()
    await expect(page).toHaveURL(new RegExp("#"+id+"$"))
    await expect(link).toHaveAttribute("aria-current","location")
    await expect(nav).toBeInViewport()
    const navBox=await nav.boundingBox()
    expect(navBox!.y).toBeGreaterThanOrEqual(0)
    expect(navBox!.y+navBox!.height).toBeLessThanOrEqual(72)
    const box=await page.locator("#"+id).boundingBox()
    expect(box!.y).toBeGreaterThanOrEqual(70)
  }
  await page.getByRole("link",{name:"pascal.dev"}).click()
  await expect(page).toHaveURL(/#top$/)
  await expect(nav.locator("[aria-current]")).toHaveCount(0)
})


test("service scenes depict distinct systems and retain a single stage",async({page})=>{
  await page.emulateMedia({reducedMotion:"reduce"})
  await page.goto("/#services")
  const geometry=page.locator("[data-service-geometry]")
  await expect(geometry.locator("[data-service-scene]")).toHaveCount(4)
  await page.getByRole("tab",{name:"Automation"}).click()
  const network=geometry.locator("[data-service-scene=automation]")
  await expect(network).toHaveAttribute("data-selected","true")
  await expect(network.locator("[data-service-connection]")).toHaveCount(4)
  await expect(network.locator("[data-service-packet]")).toHaveCount(4)
  await expect(network.locator("[data-source=booking][data-destination=workflow]")).toHaveCount(1)
  await expect(network.locator("[data-source=workflow]")).toHaveCount(3)
  await expect(network.locator("[data-service-packet][data-destination=confirmation]")).toHaveCount(1)
  await expect(geometry).toHaveCount(1)
})


test("AI integration connects business knowledge with assisted responses",async({page})=>{
  await page.emulateMedia({reducedMotion:"reduce"})
  await page.setViewportSize({width:320,height:700})
  await page.goto("/#services")
  const services=page.locator("#services")
  await services.getByRole("tab",{name:"AI Integration"}).click()
  await expect(services.getByRole("heading",{name:"Bring intelligence to your business",exact:true})).toBeVisible()
  const scene=services.locator("[data-service-scene=ai-integration]")
  await expect(scene).toHaveAttribute("data-selected","true")
  await expect(scene.locator("[data-neural-node]")).toHaveCount(26)
  await expect(scene.locator("[data-neural-edge]").first()).toBeAttached()
  await expect(scene.locator("[data-source=knowledge][data-destination=ai]")).toHaveCount(1)
  await expect(scene.locator("[data-source=ai][data-destination=review]")).toHaveCount(1)
  await expect(services.getByRole("link",{name:"Discuss your AI integration"})).toHaveAttribute("href","#contact")
  await services.getByRole("tab",{name:"AI Integration"}).press("ArrowRight")
  await expect(services.getByRole("tab",{name:"Websites"})).toBeFocused()
})


test("service inquiries carry context to contact without discarding entered details",async({page})=>{
  await page.emulateMedia({reducedMotion:"reduce"})
  await page.setViewportSize({width:390,height:844})
  await page.goto("/#services")
  await page.locator("#contact-name").fill("Example Visitor")
  await page.locator("#contact-message").fill("I would like to discuss my business.")
  for(const [tab,action] of [["Websites","Discuss your website"],["Applications","Discuss your application"],["Automation","Discuss your automation"],["AI Integration","Discuss your AI integration"]]){
    await page.locator("#services").getByRole("tab",{name:tab,exact:true}).click()
    await page.getByRole("link",{name:action,exact:true}).click()
    await expect(page).toHaveURL(/#contact$/)
    await expect(page.locator("#contact-project")).toHaveValue(tab)
    await expect(page.locator("#contact-name")).toHaveValue("Example Visitor")
    await expect(page.locator("#contact-message")).toHaveValue("I would like to discuss my business.")
  }
  await page.locator("#contact-project").fill("My specific use case")
  await page.locator("#services").getByRole("tab",{name:"Websites",exact:true}).click()
  await expect(page.locator("#contact-project")).toHaveValue("My specific use case")
})

test("rapid service switches settle on exactly the last selected scene",async({page})=>{
  await page.emulateMedia({reducedMotion:"no-preference"})
  await page.goto("/#services")
  const services=page.locator("#services")
  await services.getByRole("tab",{name:"AI Integration",exact:true}).click()
  await services.getByRole("tab",{name:"Automation",exact:true}).click()
  await services.getByRole("tab",{name:"Applications",exact:true}).click()
  await expect(services.getByRole("tab",{name:"Applications"})).toHaveAttribute("aria-selected","true")
  await expect(services.locator("[data-service-scene][data-selected=true]")).toHaveCount(1)
  await expect(services.locator("[data-service-scene=applications]")).toHaveCSS("opacity","1")
  await expect(services.locator("[data-service-scene=ai-integration]")).toHaveCSS("opacity","0")
  await expect(services.getByRole("tabpanel")).toHaveCount(1)
})


test("spatial camera and projected neural coordinates respond to the same gesture",async({page})=>{
  await page.emulateMedia({reducedMotion:"no-preference"})
  await page.goto("/#services")
  await page.getByRole("tab",{name:"AI Integration",exact:true}).click()
  const visual=page.locator("[data-service-visual]")
  await visual.scrollIntoViewIfNeeded()
  const tilt=visual.locator("[data-service-tilt]")
  const node=visual.locator("[data-neural-node]").nth(7)
  const edge=visual.locator("[data-neural-edge]").nth(2)
  const before={node:await node.getAttribute("cx"),edge:await edge.getAttribute("d")}
  const box=(await visual.boundingBox())!
  await page.mouse.move(box.x+box.width*.8,box.y+box.height*.3)
  await expect.poll(()=>tilt.getAttribute("style")).toContain("rotateY")
  await expect.poll(()=>node.getAttribute("cx")).not.toBe(before.node)
  await expect.poll(()=>edge.getAttribute("d")).not.toBe(before.edge)
  await expect(page.getByRole("tab",{name:"AI Integration"})).toHaveAttribute("aria-selected","true")
})


test("website and application scenes illustrate actionable sequences",async({page})=>{
  await page.emulateMedia({reducedMotion:"reduce"})
  await page.goto("/#services")
  const services=page.locator("#services")
  const web=services.locator("[data-service-scene=websites]")
  await expect(web.locator("[data-web-action]")).toHaveCount(2)
  await expect(web.locator("[data-web-result]")).toHaveCSS("opacity","1")
  await services.getByRole("tab",{name:"Applications",exact:true}).click()
  const app=services.locator("[data-service-scene=applications]")
  await expect(app).toHaveAttribute("data-selected","true")
  await expect(app.locator("[data-source=interface][data-destination=process]")).toHaveCount(1)
  await expect(app.locator("[data-source=data][data-destination=process]")).toHaveCount(1)
  await expect(app.locator("[data-source=process][data-destination=interface]")).toHaveCount(1)
})

test("the four services are reflected in the homepage and inquiry guidance",async({page})=>{
  await page.emulateMedia({reducedMotion:"reduce"})
  await page.goto("/")
  await expect(page).toHaveTitle(/automation & AI integration/)
  await expect(page.locator("#main-content")).toContainText("Websites, custom applications, automation and AI integration.")
  await page.getByRole("tab",{name:"AI Integration",exact:true}).click()
  await page.getByRole("link",{name:"Discuss your AI integration"}).click()
  await expect(page.locator("#contact-project")).toHaveValue("AI Integration")
  await expect(page.locator("#contact-message")).toHaveAttribute("placeholder",/business information/)
  await expect(page.locator("#contact-message")).toHaveValue("")
})


test("a featured project can inspire a contextual inquiry without sending a message",async({page})=>{
  await page.emulateMedia({reducedMotion:"reduce"})
  await page.addInitScript(()=>{window.open=()=>null})
  await page.goto("/#selected-work")
  const work=page.locator("#selected-work")
  await work.getByRole("tab",{name:"Open Narrative",exact:true}).click()
  await work.getByRole("link",{name:"Discuss a similar project"}).click()
  await expect(page).toHaveURL(/#contact$/)
  await expect(page.locator("#contact-project")).toHaveValue("AI Integration")
  await expect(page.getByText("Inspired by: Open Narrative",{exact:true})).toBeVisible()
  await page.locator("#contact-name").fill("Example Visitor")
  await page.locator("#contact-message").fill("I would like a similar tool for my business.")
  await page.getByRole("button",{name:"Continue to WhatsApp"}).click()
  const link=page.getByRole("link",{name:"Open the prepared message directly"})
  await expect(link).toBeVisible()
  expect(decodeURIComponent((await link.getAttribute("href"))??"")).toContain("Reference project: Open Narrative")
  await page.getByRole("button",{name:"Remove reference"}).click()
  await expect(page.getByText("Inspired by: Open Narrative",{exact:true})).toHaveCount(0)
  await expect(link).toHaveCount(0)
  await expect(page.locator("#contact-message")).toHaveValue("I would like a similar tool for my business.")
})


test("mobile chapters keep a compact rhythm and a visible process path",async({page})=>{
  await page.setViewportSize({width:390,height:844})
  await page.emulateMedia({reducedMotion:"reduce"})
  await page.goto("/")
  const process=page.locator("#philosophy ol")
  await expect(process).toHaveCSS("border-left-width","1px")
  await expect(process.locator("li")).toHaveCount(3)
  const section=page.locator("#selected-work")
  await expect(section).toHaveCSS("padding-top","48px")
  await expect(page.locator("#contact")).toHaveCSS("padding-top","56px")
})


test("hero service links open the corresponding scene without starting an inquiry",async({page})=>{
  await page.emulateMedia({reducedMotion:"reduce"})
  await page.setViewportSize({width:390,height:844})
  await page.goto("/")
  const hero=page.locator("#main-content")
  const services=page.locator("#services")
  for(const name of ["AI Integration","Automation","Applications","Websites"]){
    await hero.locator("[data-hero-service]").filter({hasText:new RegExp(name==="Applications"?"custom applications":name,"i")}).click()
    await expect(page).toHaveURL(/#services$/)
    await expect(services.getByRole("tab",{name,exact:true})).toHaveAttribute("aria-selected","true")
    await expect(page.locator("#contact-project")).toHaveValue("")
    await page.getByRole("link",{name:"pascal.dev",exact:true}).click()
  }
})


test("service selection leads to a relevant project while manual exploration stays independent",async({page})=>{
 await page.emulateMedia({reducedMotion:"reduce"})
 for(const width of [390,1440]){
  await page.setViewportSize({width,height:900})
  await page.goto("/")
  const work=page.locator("[data-project-experience]"),services=page.locator("#services")
  for(const [name,slug,project] of [["Automation","not-your-money-laundry","Not Your Money Laundry"],["AI Integration","open-narrative","Open Narrative"],["Applications","nativa-market","Nativa Market"],["Websites","mandalas-hostal","Mandalas Hostal"]]){
   await services.getByRole("tab",{name,exact:true}).click()
   await expect(work).toHaveAttribute("data-active-project",slug)
   await services.getByRole("link",{name:"See this in a project",exact:true}).click()
   await expect(page).toHaveURL(/#selected-work$/)
   await expect(work.getByRole("tabpanel").getByRole("heading",{name:project,exact:true})).toBeVisible()
   await expect(page.locator("#contact-project")).toHaveValue("")
  }
  await work.getByRole("tab",{name:"Simbiosis",exact:true}).click()
  await expect(work).toHaveAttribute("data-active-project","simbiosis")
  await expect(services.getByRole("tab",{name:"Websites",exact:true})).toHaveAttribute("aria-selected","true")
  await expect(work.getByRole("tabpanel").getByRole("link",{name:"View project"})).toHaveAttribute("href","/projects/simbiosis")
  await work.getByRole("link",{name:"Discuss a similar project"}).click()
  await expect(page.getByText("Inspired by: Simbiosis",{exact:true})).toBeVisible()
  expect(await page.evaluate(()=>document.documentElement.scrollWidth<=document.documentElement.clientWidth)).toBe(true)
 }
})
