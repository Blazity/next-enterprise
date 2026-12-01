import { expect, test } from "@playwright/test"

test("adds, validates and deletes a note", async ({ page }) => {
  const title = `Note ${crypto.randomUUID()}`
  await page.goto("/notes")

  await page.getByRole("button", { name: "Add note" }).click()
  await expect(page.getByRole("alert").filter({ hasText: "Enter a title." })).toBeVisible()

  await page.getByLabel("Title").fill(title)
  await page.getByRole("button", { name: "Add note" }).click()
  const notes = page.getByRole("list", { name: "Notes" })
  await expect(notes.getByText(title)).toBeVisible()
  await expect(page.getByLabel("Title")).toHaveValue("")

  await page.reload()
  await expect(notes.getByText(title)).toBeVisible()

  await page.getByRole("button", { name: `Delete "${title}"` }).click()
  await expect(page.getByText(title)).toHaveCount(0)
})
