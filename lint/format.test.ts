// @vitest-environment node
import { Linter } from "eslint"
import { format, resolveConfig } from "prettier"
import { expect, it } from "vitest"
import config from "./format.mjs"

it("formats consecutive guards with braces and one blank line between statements", async () => {
  const filePath = "features/invoices/rules.ts"
  const input = `export function label(value: number) {
  const count = Math.abs(value)
  if (count === 0) return "none"
  if (count === 1) return "one"
  return "many"
}
`
  const eslint = new Linter()
  const result = eslint.verifyAndFix(input, config, { filename: filePath })
  const options = await resolveConfig(filePath)
  const output = await format(result.output, { ...options, filepath: filePath })

  expect(output).toBe(`export function label(value: number) {
  const count = Math.abs(value)

  if (count === 0) {
    return "none"
  }

  if (count === 1) {
    return "one"
  }

  return "many"
}
`)
  expect(eslint.verify(output, config, { filename: filePath })).toEqual([])
})
