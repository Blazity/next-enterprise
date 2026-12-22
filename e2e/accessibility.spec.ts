import { AxeBuilder } from "@axe-core/playwright"
import { expect, test } from "@playwright/test"

const PAGES = ["/"]

for (const path of PAGES) {
  test(`${path} has no accessibility violations`, async ({ page }) => {
    await page.goto(path)

    const { violations } = await new AxeBuilder({ page }).analyze()

    expect(violations.map(({ help, nodes }) => ({ help, elements: nodes.map(({ html }) => html) }))).toEqual([])
  })
}
