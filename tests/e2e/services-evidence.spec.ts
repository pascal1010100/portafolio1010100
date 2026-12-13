import { expect, test } from "@playwright/test"

const expected = [
  { goal: "Get more customers", service: "Websites & bookings", cases: [["Mandalas Hostal — direct bookings", "/projects/mandalas-hostal"], ["GuateRaw — travel website", "/projects/guateraw-travel"]] },
  { goal: "Sell online", service: "Online stores & apps", cases: [["Nativa Market — store demo", "/projects/nativa-market"], ["Open Narrative — web app", "/projects/open-narrative"]] },
  { goal: "Simplify daily work", service: "Business tools & automation", cases: [["Not Your Money Laundry — service requests", "/projects/not-your-money-laundry"], ["Mandalas Hostal — operations", "/projects/mandalas-hostal"]] },
]

for (const viewport of [{width:1440,height:900},{width:320,height:568}]) {
  test("connects business goals to real examples at " + viewport.width, async ({ page }) => {
    await page.setViewportSize(viewport)
    await page.goto("/#services")
    const services = page.locator("#services")
    for (const item of expected) {
      const button = services.getByRole("button", {name:item.goal})
      await button.click()
      await expect(button).toHaveAttribute("aria-pressed", "true")
      await expect(services.getByRole("heading", {name:item.service})).toBeVisible()
      const example = services.getByRole("link", {name:/Explore example:/})
      await expect(example).toBeVisible()
      await expect(example.locator("img")).toBeVisible()
      await expect(example).toHaveAttribute("href",item.cases[item.goal === "Get more customers" ? 1 : 0][1])
      await expect(services.getByRole("link",{name:/Let’s talk about your business/})).toHaveAttribute("href","#contact")
      const evidence = services.getByRole("list", {name:"Related projects"})
      await expect(evidence.getByRole("link")).toHaveCount(2)
      for (const [name,href] of item.cases) {
        const link = evidence.getByRole("link", {name})
        await expect(link).toHaveAttribute("href",href)
        expect((await link.boundingBox())!.height).toBeGreaterThanOrEqual(44)
      }
    }
    expect(await page.evaluate(()=>document.documentElement.scrollWidth)).toBeLessThanOrEqual(viewport.width)
  })
}
