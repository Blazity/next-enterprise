import { expect, test } from "@playwright/test"

test("adds, validates and deletes a note", async ({ page }) => {
  const title = `Note ${crypto.randomUUID()}`
  await page.goto("/notes")

  await page.getByRole("button", { name: "Add note" }).click()
  await expect(page.getByRole("alert").filter({ hasText: "Enter a title." })).toBeVisible()

  // A rejected title stays in the field so it can be corrected.
  const tooLong = "x".repeat(121)
  await page.getByLabel("Title").fill(tooLong)
  await page.getByRole("button", { name: "Add note" }).click()
  await expect(page.getByRole("alert").filter({ hasText: "Keep the title under 120 characters." })).toBeVisible()
  await expect(page.getByLabel("Title")).toHaveValue(tooLong)

  await page.getByLabel("Title").fill(title)
  await page.getByRole("button", { name: "Add note" }).click()
  const notes = page.getByRole("list", { name: "Notes" })
  await expect(notes.getByText(title)).toBeVisible()
  await expect(page.getByLabel("Title")).toHaveValue("")
  await expect(page.getByRole("main").getByRole("alert")).toHaveCount(0)

  await page.reload()
  await expect(notes.getByText(title)).toBeVisible()

  await page.getByRole("button", { name: `Delete "${title}"` }).click()
  await expect(page.getByText(title)).toHaveCount(0)
})

test("handles a note submitted before the page's scripts have loaded", async ({ page }) => {
  const title = `Note ${crypto.randomUUID()}`
  let releaseScripts = () => {}
  const scriptsHeld = new Promise<void>((resolve) => (releaseScripts = resolve))
  await page.route("**/_next/static/**/*.js", async (route) => {
    await scriptsHeld
    await route.continue()
  })

  // The whole document is parsed (scripts are async, so this does not wait for them) before the submit.
  await page.goto("/notes", { waitUntil: "domcontentloaded" })
  await page.getByLabel("Title").fill(title)
  // Enter submits the form. A click would wait for a stable frame, which WebKit does not paint while
  // scripts are pending.
  await page.getByLabel("Title").press("Enter")
  releaseScripts()

  await expect(page.getByRole("list", { name: "Notes" }).getByText(title)).toBeVisible()
  await page.getByRole("button", { name: `Delete "${title}"` }).click()
  await expect(page.getByText(title)).toHaveCount(0)
})
