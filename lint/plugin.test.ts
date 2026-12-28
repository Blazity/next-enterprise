// @vitest-environment node
import { describe, expect, it } from "vitest"
import { readdirSync } from "node:fs"
import project from "./plugin.mjs"

const guides = readdirSync(new URL("../agents/", import.meta.url), { withFileTypes: true })
  .filter((entry) => entry.isFile() && entry.name.endsWith(".md"))
  .map((entry) => `agents/${entry.name}`)

describe("project lint diagnostics", () => {
  for (const [name, rule] of Object.entries(project.rules)) {
    it(`links every project/${name} message to an existing guide`, () => {
      const messages = Object.entries(rule.meta?.messages ?? {})
      expect(messages.length).toBeGreaterThan(0)

      for (const [id, message] of messages) {
        const hasGuide = guides.some((guide) => message.endsWith(`See ${guide}.`))
        expect(hasGuide, `${name}.${id}: ${message}`).toBe(true)
      }
    })
  }
})
