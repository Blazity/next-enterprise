import { expect, it } from "vitest"
import { z } from "zod"
import { actionClient, type ActionOutcome, formErrors, formInput } from "@/lib/safe-action"

const schema = z.object({ title: z.string().trim().min(1, "Enter a title."), cover: z.instanceof(File) })
const upload = actionClient
  .inputSchema(formInput(schema), { handleValidationErrorsShape: formErrors })
  .stateAction(async ({ parsedInput }) => ({ title: parsedInput.title, filename: parsedInput.cover.name }))

it("parses a form with a file and returns only text for correction when validation fails", async () => {
  const form = new FormData()
  form.set("title", "  ")
  form.set("cover", new File(["x"], "cover.png"))
  const rejected = await upload({}, form)
  expect(rejected.validationErrors?.fieldErrors.title).toEqual(["Enter a title."])
  expect(rejected.validationErrors?.values).toEqual({ title: "  " })

  form.set("title", "  Cover  ")
  expect((await upload({}, form)).data).toEqual({ title: "Cover", filename: "cover.png" })
})

it("returns a refused submission as data and accepts a corrected retry", async () => {
  type UploadOutcome = ActionOutcome<"empty-file", { title: string }>
  const save = actionClient
    .inputSchema(formInput(schema), { handleValidationErrorsShape: formErrors })
    .stateAction(async ({ parsedInput: { title, cover } }): Promise<UploadOutcome> => {
      if (cover.size === 0) {
        return { ok: false, reason: "empty-file", values: { title } }
      }

      return { ok: true }
    })

  const form = new FormData()
  form.set("title", "Cover")
  form.set("cover", new File([], "cover.png"))
  const refused = await save({}, form)
  expect(refused.data).toEqual({ ok: false, reason: "empty-file", values: { title: "Cover" } })
  expect(refused.validationErrors).toBeUndefined()
  expect(refused.serverError).toBeUndefined()

  form.set("cover", new File(["x"], "cover.png"))
  expect((await save(refused, form)).data).toEqual({ ok: true })
})
