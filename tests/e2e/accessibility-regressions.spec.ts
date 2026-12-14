import { expect, test } from "@playwright/test"

for (const { route, activeLink } of [
  { route: "/projects", activeLink: "Work" },
  { route: "/projects/nativa-market", activeLink: "Work" },
  { route: "/hiring", activeLink: "Hiring" },
]) {
  test(`identifica la página activa en el menú móvil de ${route}`, async ({ page }) => {
    await page.setViewportSize({ width: 390, height: 844 })
    await page.goto(route)
    const menuButton = page.getByRole("button", { name: "Open menu" })
    await menuButton.click()
    const navigation = page.getByRole("navigation", { name: "Mobile navigation" })
    const currentLink = navigation.getByRole("link", { name: activeLink, exact: true })
    await expect(currentLink).toHaveAttribute("aria-current", "page")
    await expect(currentLink).toHaveCSS("text-decoration-line", "underline")
    await expect(navigation.locator("[aria-current]")).toHaveCount(1)
    await page.keyboard.press("Escape")
    await expect(navigation).toBeHidden()
    await expect(menuButton).toBeFocused()
  })
}

test("permite navegar por la portada en móvil", async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 })
  await page.goto("/")
  const navigation = page.getByRole("navigation", { name: "Main navigation" })
  for (const [name, id] of [["Services", "expertise"], ["Work", "selected-work"], ["Contact", "contact"]]) {
    await navigation.getByRole("link", { name, exact: true }).click()
    await expect(page).toHaveURL(new RegExp("#" + id + "$"))
    await expect(page.locator("#" + id)).toBeVisible()
  }
})

test("permite regresar al inicio desde el footer", async ({ page }) => {
  await page.goto("/#contact")
  const link = page.getByRole("link", { name: /Back to top/ })
  await link.focus()
  await expect(link).toBeFocused()
  await page.keyboard.press("Enter")
  await expect(page).toHaveURL(/#top$/)
  await expect(page.getByRole("heading", { level: 1 })).toBeInViewport()
})

test("muestra un foco consistente en los campos del formulario de contacto", async ({
  page,
}) => {
  await page.goto("/#contact")

  const fields = [
    page.getByRole("textbox", { name: /Name.*required/ }),
    page.getByRole("textbox", { name: "What do you need help with?" }),
    page.getByRole("textbox", { name: /Tell me about your idea.*required/ }),
  ]

  for (const field of fields) {
    await field.focus()
    await expect(field).toBeFocused()

    const boxShadow = await field.evaluate((element) =>
      getComputedStyle(element).boxShadow,
    )
    expect(boxShadow).not.toBe("none")
  }
})
