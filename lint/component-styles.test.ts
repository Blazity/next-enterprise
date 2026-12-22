// @vitest-environment node
import parser from "@typescript-eslint/parser"
import { Linter } from "eslint"
import { describe, expect, it } from "vitest"
import { noExportedStyles } from "./component-styles.mjs"

function violations(code: string, filename = "components/table.tsx") {
  return new Linter()
    .verify(
      code,
      {
        files: ["**/*.{tsx,ts}"],
        languageOptions: { parser },
        plugins: { project: { rules: { "no-exported-styles": noExportedStyles } } },
        rules: { "project/no-exported-styles": "error" },
      },
      { filename }
    )
    .map((message) => message.messageId)
}

describe("component styles", () => {
  it.each([
    'export const styles = {cell: "px-4"}',
    'export const classNames = ["px-2", "py-4"]',
    'export const tdClass = "p-2"',
    'const cell = "p-2"; export { cell as cellClasses }',
    'const rowClassName = "text-sm"; export default rowClassName',
    'export const CELL_CLASSES = { base: "p-2" } as const',
    'export const { cell: tdClass } = { cell: "p-2" }',
    'export const [tdClass] = ["p-2"]',
    'export const { base } = { base: "p-2" }; const cell = <td className={base} />',
    'export function buttonStyles() { return "p-2" }',
    'import { cva as variants } from "class-variance-authority"; export const recipe = variants("p-2")',
    'import { cn } from "cn"; export const base = cn("p-2")',
    'export default "p-2"',
    'export const base = "px-4"; export function Cell() { return <td className={base} /> }',
    'const base = "px-4"; export { base as other }; const cell = <td className={base} />',
    'const base = "px-4"; export default base',
    'const recipe = cn("px-4"); export { recipe }',
  ])("rejects %s", (code) => {
    expect(violations(code)).toEqual(["privateStyles"])
    expect(violations(code, "features/invoices/components/invoice-table.tsx")).toEqual(["privateStyles"])
  })

  it.each([
    'import { base as other } from "@/components/table"; const cell = <td className={other} />',
    'import * as table from "@/components/table"; const cell = <td className={cn(table.base, "px-3")} />',
    'import { base } from "@/components/table"; const style = cn(base, "pr-2"); const cell = <td className={style} />',
    'import { recipe } from "@/features/invoices/components/row"; const cell = <td className={recipe()} />',
  ])("rejects class values imported under arbitrary names in %s", (code) => {
    expect(violations(code, "features/invoices/components/list.tsx")).toEqual(["privateStyles"])
  })

  it("allows non-component modules to export their own data", () => {
    expect(violations('export const travelClass = "first"', "features/booking/rules.ts")).toEqual([])
  })

  it.each([
    'const tdClass = "p-2"; export const Cell = ({ className }) => <td className={cn(tdClass, className)} />',
    'export type ButtonVariants = "primary" | "secondary"',
    "export function BadgeStyle() { return <span /> }",
    'import { isReady } from "@/components/check"; const name = <td className={isReady() ? "dark" : "light"} />',
    'import styles from "@/components/table.module.css"; const row = <tr className={styles.row} />',
    'import styles from "@/features/invoices/components/list.module.scss"; const row = <tr className={cn(styles.row)} />',
    'import { active } from "@/components/check"; const row = <tr className={cn(active && "bg-white")} />',
    'export const LABEL = "Retry"',
    'export const { label } = { label: "Retry" }',
    'const { tdClass } = { tdClass: "p-2" }; export const Cell = () => <td className={tdClass} />',
    'import { Cell } from "@/components/table"; export const Row = () => <Cell className="text-right" />',
    'import { cn } from "cn"; export function Label() { return <span className={cn("px-4")} /> }',
  ])("allows %s", (code) => {
    expect(violations(code)).toEqual([])
  })
})
