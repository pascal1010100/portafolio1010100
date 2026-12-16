import { expect, test } from "@playwright/test"
import { siteUrl } from "../../src/lib/site"

const slugs=["mandalas-hostal","taylor-warner-digital","taller-caos","simbiosis","nomada-fantasma","guateraw-travel","open-narrative","not-your-money-laundry","nativa-market"]

test("switches between languages on matching public pages",async({page})=>{
  await page.goto("/")
  await expect(page.locator("html")).toHaveAttribute("lang","en")
  await page.getByRole("link",{name:"Cambiar a español"}).click()
  await expect(page).toHaveURL(/\/es$/)
  await expect(page.locator("html")).toHaveAttribute("lang","es")
  await expect(page.getByRole("heading",{name:"Tecnología que funciona para tu negocio."})).toBeVisible()
  const enAlternate = await page.locator('link[hreflang="en"]').getAttribute("href")
  const esAlternate = await page.locator('link[hreflang="es"]').getAttribute("href")
  expect(new URL(enAlternate!).href).toBe(new URL("/",siteUrl).href)
  expect(new URL(esAlternate!).href).toBe(new URL("/es",siteUrl).href)
  await page.getByRole("link",{name:"Ver todos los proyectos"}).click()
  await expect(page).toHaveURL(/\/es\/projects$/)
  await expect(page.getByRole("heading",{name:"Explora nuestros proyectos."})).toBeVisible()
  await page.getByRole("link",{name:"Ver proyecto"}).click()
  await expect(page).toHaveURL(/\/es\/projects\/mandalas-hostal$/)
  await page.getByRole("link",{name:"Switch to English"}).click()
  await expect(page).toHaveURL(/\/projects\/mandalas-hostal$/)
  await expect(page.locator("html")).toHaveAttribute("lang","en")
})

test("all cases and hiring have Spanish content and language metadata",async({page})=>{
 for(const slug of slugs){
   const response=await page.goto(`/es/projects/${slug}`)
   expect(response?.ok()).toBeTruthy()
   await expect(page.locator("html")).toHaveAttribute("lang","es")
   await expect(page.getByText("El reto",{exact:true})).toBeVisible()
   await expect(page.getByText("Lo que construí",{exact:true})).toBeVisible()
   await expect(page.getByRole("link",{name:"Switch to English"})).toHaveAttribute("href",`/projects/${slug}`)
 }
 await page.goto("/es/hiring")
 await expect(page.getByRole("heading",{name:"Desarrollador full-stack enfocado en producto."})).toBeVisible()
})

test("Spanish form prepares a localized WhatsApp message without sending",async({page})=>{
 await page.goto("/es")
 await page.evaluate(()=>{ window.open = (url)=>{(window as Window & {capturedUrl?:string}).capturedUrl=String(url);return null} })
 await page.getByLabel("Nombre").fill("Prueba")
 await page.getByLabel("¿En qué necesitas ayuda?").fill("Aplicaciones")
 await page.getByLabel("Cuéntame tu idea").fill("Necesito una aplicación de gestión.")
 await page.getByRole("button",{name:"Continuar a WhatsApp"}).click()
 const url=await page.evaluate(()=>(window as Window & {capturedUrl?:string}).capturedUrl)
 expect(url).toBeTruthy()
 expect(new URL(url!).searchParams.get("text")).toContain("Nombre: Prueba")
 expect(new URL(url!).searchParams.get("text")).toContain("Proyecto o idea: Aplicaciones")
 expect(new URL(url!).searchParams.get("text")).toContain("Contexto:")
})

for(const width of [320,390,1440]){
 test(`Spanish layout stays within ${width}px`,async({page})=>{
  await page.setViewportSize({width,height:844})
  for(const path of ["/es","/es/projects","/es/projects/simbiosis","/es/hiring"]){
   await page.goto(path)
   await expect(page.getByRole("link",{name:"Switch to English"})).toBeVisible()
   const sizes=await page.evaluate(()=>({actual:document.documentElement.scrollWidth,viewport:window.innerWidth}))
   expect(sizes.actual).toBeLessThanOrEqual(sizes.viewport+1)
  }
 })
}
