import { expect, test } from "@playwright/test"

const expectedEvidence = [
  {
    service: "Websites and online stores",
    cases: [
      {
        name: "Mandalas Hostal: Direct online bookings",
        href: "/projects/mandalas-hostal",
      },
      {
        name: "GuateRaw Travel: Website with booking options",
        href: "/projects/guateraw-travel",
      },
    ],
  },
  {
    service: "Business tools and automation",
    cases: [
      {
        name: "Not Your Money Laundry: Pickup requests via WhatsApp",
        href: "/projects/not-your-money-laundry",
      },
      {
        name: "Mandalas Hostal: Connected reservation and room information",
        href: "/projects/mandalas-hostal",
      },
    ],
  },
  {
    service: "Custom web applications",
    cases: [
      {
        name: "Nativa Market: Online store demo",
        href: "/projects/nativa-market",
      },
      {
        name: "Open Narrative: AI writing tool",
        href: "/projects/open-narrative",
      },
    ],
  },
  {service:"AI assistants and integrations",cases:[{name:"Open Narrative: AI-powered writing assistant",href:"/projects/open-narrative"}]},
]

test("conecta cada servicio con casos relevantes y evidencia concreta", async ({ page }) => {
  await page.goto("/#services")

  const services = page.locator("#services")

  for (const expected of expectedEvidence) {
    const tab = expected.service === "Websites and online stores" ? "Websites" : expected.service === "Custom web applications" ? "Applications" : expected.service === "AI assistants and integrations" ? "AI Integration" : "Automation"
    await services.getByRole("tab", { name: tab }).click()
    const service = services.locator("article").filter({
      has: page.getByRole("heading", { name: expected.service, exact: true }),
    })

    await expect(service).toHaveCount(1)
    await expect(
      service.getByRole("list", { name: `${expected.service} relevant case studies` }),
    ).toBeVisible()

    for (const caseStudy of expected.cases) {
      await expect(service.getByRole("link", { name: caseStudy.name })).toHaveAttribute(
        "href",
        caseStudy.href,
      )
    }
  }
})

test("mantiene la evidencia usable y sin overflow en móvil", async ({ page }) => {
  await page.setViewportSize({ width: 320, height: 568 })
  await page.goto("/#services")

  for (const tab of ["Websites","Applications","Automation","AI Integration"]) {
    await page.getByRole("tab",{name:tab}).click()
    const links = page.locator("#services").getByRole("tabpanel").getByRole("link")
    await expect(links).toHaveCount(tab==="AI Integration"?3:4)
    for (const link of await links.all()) {
      const box = await link.boundingBox()
      expect(box).not.toBeNull()
      expect(box!.height).toBeGreaterThanOrEqual(44)
    }
  }

  const dimensions = await page.evaluate(() => ({
    clientWidth: document.documentElement.clientWidth,
    scrollWidth: document.documentElement.scrollWidth,
  }))
  expect(dimensions.scrollWidth).toBeLessThanOrEqual(dimensions.clientWidth)
})
