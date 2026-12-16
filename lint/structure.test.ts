// @vitest-environment node
import { Linter } from "eslint"
import { describe, expect, it } from "vitest"
import { noEffectDataFetch } from "./no-effect-data-fetch.mjs"
import { fileLayout, moduleBoundaries } from "./structure.mjs"

function violations(filename: string, code: string) {
  const linter = new Linter()
  const messages = linter.verify(
    code,
    {
      files: ["**/*.{ts,tsx}"],
      plugins: { project: { rules: { layout: fileLayout, boundary: moduleBoundaries, effects: noEffectDataFetch } } },
      rules: { "project/layout": "error", "project/boundary": "error", "project/effects": "error" },
    },
    { filename }
  )
  return messages.map((message) => message.messageId)
}

const section = "@/features/invoices/components/invoices-section"
const form = "features/invoices/components/create-invoice-form.tsx"

describe("feature boundaries", () => {
  it.each([
    ["app/invoices/page.tsx", section],
    ["features/projects/components/projects-section.tsx", section],
    [form, "@/features/invoices/actions"],
    [form, "@/lib/use-copy"],
    [form, "next-safe-action/hooks"],
  ])("lets %s import %s", (file, source) => {
    expect(violations(file, `import "${source}"`)).toEqual([])
  })

  it.each([
    [form, 'import "./delete-invoice-button"', "alias"],
    [form, 'import "../actions"', "alias"],
    [form, "import(`../actions`)", "alias"],
    [form, 'import "@//features/projects/actions"', "alias"],
    [form, 'import "@/features/invoices/../projects/actions"', "alias"],
    ["app/page.tsx", 'import "@/features/invoices"', "private"],
    ["app/page.tsx", 'import "@/features/invoices/components/create-invoice-form"', "private"],
    [form, 'import("@/features/projects/queries")', "private"],
    [form, 'import "@/app/invoices/page"', "app"],
    ["lib/api/billing.ts", 'import "@/features/invoices/repository"', "shared"],
    ["lib/read.ts", 'import "@/features/invoices/repository"', "shared"],
    ["components/list.tsx", `import "${section}"`, "shared"],
    [form, 'export { createInvoice } from "@/features/invoices/actions"', "barrel"],
    [form, 'export * from "@/features/invoices/actions"', "barrel"],
    [form, 'import { createInvoice } from "@/features/invoices/actions"; export { createInvoice }', "barrel"],
  ])("rejects %s using %s", (file, code, id) => {
    expect(violations(file, code)).toEqual([id])
  })
})

describe("file layout", () => {
  it.each(["lib/use-copy.test.ts", "components/invoice-card.stories.tsx", "app/invoices/[invoiceId]/page.tsx", form])(
    "accepts %s",
    (file) => expect(violations(file, "")).toEqual([])
  )
  it.each([
    ["app/invoices/useDraft.ts", "name"],
    ["lib/use-Copy.ts", "name"],
    ["lib/useCopy.test.ts", "name"],
    ["components/InvoiceCard.stories.tsx", "name"],
    ["components/card/card.tsx", "folder"],
    ["features/invoices/index.ts", "index"],
    ["features/invoices/create-invoice-form.tsx", "feature"],
  ])("rejects %s", (file, id) => expect(violations(file, "")).toEqual([id]))
})

describe("state actions", () => {
  const setup = `
    import { useEffect } from "react"
    import { useStateAction } from "next-safe-action/hooks"
    const { formAction: submit } = useStateAction(save)
  `

  it("catches an aliased form action dispatched from an effect", () => {
    expect(violations(form, setup + "useEffect(() => submit(data), [])")).toEqual(["noFetch"])
  })

  it("allows registering a handler that runs later", () => {
    expect(violations(form, setup + 'useEffect(() => listen("save", () => submit(data)), [])')).toEqual([])
  })
})
