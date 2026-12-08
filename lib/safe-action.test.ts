import { describe, expect, it } from "vitest"
import { z } from "zod"

import { formErrors, formInput } from "./safe-action"

describe("formInput", () => {
  it("validates the fields of a posted form, files included", () => {
    const schema = formInput(z.object({ title: z.string().min(1), cover: z.instanceof(File) }))
    const form = new FormData()
    form.set("title", "Hello")
    form.set("cover", new File(["x"], "cover.png"))

    expect(schema.parse(form)).toMatchObject({ title: "Hello" })
    expect(schema.safeParse(new FormData()).success).toBe(false)
  })
})

describe("formErrors", () => {
  it("returns the messages per field and the submitted text, without files", async () => {
    const form = new FormData()
    form.set("title", "")
    form.set("cover", new File(["x"], "cover.png"))

    const errors = { _errors: ["Try again."], title: { _errors: ["Enter a title."] } }

    expect(await formErrors(errors, { clientInput: form })).toEqual({
      formErrors: ["Try again."],
      fieldErrors: { title: ["Enter a title."] },
      values: { title: "" },
    })
  })
})
