import { expect, it } from "vitest"
import { z } from "zod"
import { actionClient, formErrors, formInput } from "@/lib/safe-action"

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
