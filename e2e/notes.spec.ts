import { expect, type Page, test } from "@playwright/test"

async function addValidateAndDelete(page: Page) {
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

  // A fresh visit, not a reload: without JavaScript the page is the response to the form post, and
  // reloading it would post the form again. The visit is retried because the page is cached: when another
  // test changes the list at the same moment, one request can still get the snapshot from just before.
  await expect(async () => {
    await page.goto("/notes")
    await expect(notes.getByText(title)).toBeVisible({ timeout: 1000 })
  }).toPass()

  await page.getByRole("button", { name: `Delete "${title}"` }).click()
  await expect(page.getByText(title)).toHaveCount(0)
}

test("adds, validates and deletes a note", async ({ page }) => {
  await addValidateAndDelete(page)
})

test("works the same before the page's JavaScript has loaded", async ({ browser }) => {
  const context = await browser.newContext({ javaScriptEnabled: false })
  await addValidateAndDelete(await context.newPage())
  await context.close()
})
