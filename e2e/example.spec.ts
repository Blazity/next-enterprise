import { expect, test } from "@playwright/test"

test("introduces the starter and links to the template", async ({ page }) => {
  await page.goto("./")

  await expect(page).toHaveTitle(/Next.js Enterprise Boilerplate/)
  await expect(page.getByRole("heading", { level: 1 })).toHaveText(/Next\.js\s*Enterprise/)
  await expect(page.getByRole("link", { name: "Use template" }).first()).toHaveAttribute(
    "href",
    "https://github.com/Blazity/next-enterprise/generate"
  )
  await expect(page.getByRole("link", { name: "Run it locally" })).toHaveAttribute("href", "#start")
})

test("shows the commands that start a project", async ({ page }) => {
  await page.goto("./")

  const start = page.getByRole("region", { name: "Start in two commands" })
  await expect(
    start.getByText("pnpm create next-app -e https://github.com/Blazity/next-enterprise my-app")
  ).toBeVisible()
  await expect(start.getByText("cd my-app && pnpm dev")).toBeVisible()
})

test("switches between pull request check examples", async ({ page }) => {
  await page.goto("./")

  const checks = page.getByRole("group", { name: "Check examples" })
  await expect(page.getByText("Use the Image wrapper.")).toBeVisible()
  await checks.getByRole("button", { name: /Types/ }).click()
  await expect(checks.getByRole("button", { name: /Types/ })).toHaveAttribute("aria-pressed", "true")
  await expect(page.getByText("Handle missing data.")).toBeVisible()
})

test("shows the guide that matches a task", async ({ page }) => {
  await page.goto("./")

  const guides = page.getByRole("list", { name: "Guides listed in AGENTS.md" })
  await expect(guides.getByRole("button")).toHaveCount(11)
  await page.getByRole("group", { name: "Example tasks" }).getByRole("button", { name: "Validate a form" }).click()
  await expect(guides.getByRole("button", { name: "Forms" })).toHaveAttribute("aria-pressed", "true")
  await expect(page.getByRole("heading", { name: "Forms and Server Actions" })).toBeVisible()
  await expect(page.getByRole("link", { name: "Read the guide" })).toHaveAttribute(
    "href",
    "https://github.com/Blazity/next-enterprise/blob/main/agents/forms.md"
  )
})

test("keeps the page within the screen on a phone", async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 })
  await page.goto("./")

  expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBe(390)
})
