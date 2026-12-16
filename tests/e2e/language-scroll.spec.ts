import { expect, test } from "@playwright/test"

for (const width of [390,1440]) {
  test(`switching language keeps the reading position at ${width}px`, async ({page}) => {
    await page.setViewportSize({width,height:844})
    await page.goto("/")
    const section = page.locator("#selected-work")
    await section.evaluate(element => window.scrollTo({
      top: window.scrollY + element.getBoundingClientRect().top + 80,
      behavior: "instant",
    }))
    await expect.poll(() => page.evaluate(() => scrollY)).toBeGreaterThan(300)
    await page.getByRole("link",{name:"Cambiar a español"}).click()
    await expect(page).toHaveURL(/\/es$/)
    await expect(page.locator("html")).toHaveAttribute("lang","es")
    await expect.poll(() => section.evaluate(el => {
      const r=el.getBoundingClientRect();return r.top < 180 && r.bottom > 180
    })).toBeTruthy()
    await expect.poll(() => page.evaluate(() => scrollY)).toBeGreaterThan(300)
    await page.getByRole("link",{name:"Switch to English"}).click()
    await expect(page).toHaveURL(/\/$/)
    await expect.poll(() => section.evaluate(el => {
      const r=el.getBoundingClientRect();return r.top < 180 && r.bottom > 180
    })).toBeTruthy()
  })
}

test("keeps the selected archive project when switching languages", async ({page}) => {
  await page.goto("/projects")
  await page.getByRole("tab",{name:"Nativa Market"}).click()
  await expect(page.locator("[data-archive-stage]")).toHaveAttribute("data-project","nativa-market")
  await page.getByRole("link",{name:"Cambiar a español"}).click()
  await expect(page).toHaveURL(/\/es\/projects#project-nativa-market$/)
  await expect(page.locator("[data-archive-stage]")).toHaveAttribute("data-project","nativa-market")
})
