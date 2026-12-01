#!/usr/bin/env node
/**
 * Scaffolds project code in the shape the lint rules expect.
 *
 *   pnpm gen feature <name>   creates features/<name>/ with a store, cache tags, a cached query, a server
 *                             action, a server component, a public index.ts and a passing unit test.
 *
 * <name> is kebab-case, for example `invoices` or `team-members`.
 */
import fs from "node:fs"
import path from "node:path"

const [kind, name] = process.argv.slice(2)

if (kind !== "feature" || !name) {
  console.error("Usage: pnpm gen feature <name>")
  process.exit(1)
}
if (!/^[a-z][a-z0-9]*(-[a-z0-9]+)*$/.test(name)) {
  console.error(`"${name}" is not kebab-case. Use lowercase words joined by hyphens, for example team-members.`)
  process.exit(1)
}

const dir = path.join(process.cwd(), "features", name)
if (fs.existsSync(dir)) {
  console.error(`features/${name} already exists. Choose another name or edit the existing feature.`)
  process.exit(1)
}

const pascal = name
  .split("-")
  .map((part) => part[0].toUpperCase() + part.slice(1))
  .join("")
const tag = `${name.toUpperCase().replaceAll("-", "_")}_TAG`

const files = {
  "tags.ts": `// Cache tags for the ${name} feature. queries.ts tags its reads with them and actions.ts updates them
// after a change. They live here because a "use server" file may only export async functions.
export const ${tag} = "${name}"
`,
  "store.ts": `import "server-only"

/**
 * ${pascal} are kept in memory, per server process. Replace this module with a database client.
 */
export type ${pascal}Item = {
  id: string
  name: string
}

const items = new Map<string, ${pascal}Item>()

export function list${pascal}(): ${pascal}Item[] {
  return [...items.values()]
}

export function add${pascal}Item(name: string): ${pascal}Item {
  const item: ${pascal}Item = { id: crypto.randomUUID(), name }
  items.set(item.id, item)
  return item
}
`,
  "store.test.ts": `import { describe, expect, it } from "vitest"

import { add${pascal}Item, list${pascal} } from "./store"

describe("${name} store", () => {
  it("lists added items", () => {
    const item = add${pascal}Item("First")

    expect(list${pascal}()).toContainEqual(item)
  })
})
`,
  "queries.ts": `import "server-only"

import { cacheLife, cacheTag } from "next/cache"

import { list${pascal} } from "./store"
import { ${tag} } from "./tags"

export async function get${pascal}() {
  "use cache"
  cacheTag(${tag})
  cacheLife("max")
  return list${pascal}()
}
`,
  "actions.ts": `"use server"

import { updateTag } from "next/cache"
import { z } from "zod"

import { actionClient } from "@/lib/safe-action"

import { add${pascal}Item } from "./store"
import { ${tag} } from "./tags"

const create${pascal}ItemSchema = z.object({
  name: z.string().trim().min(1, "Enter a name."),
})

export const create${pascal}Item = actionClient
  .inputSchema(create${pascal}ItemSchema)
  .action(async ({ parsedInput }) => {
    const item = add${pascal}Item(parsedInput.name)
    updateTag(${tag})
    return { id: item.id }
  })
`,
  [`${pascal}Section.tsx`]: `import { get${pascal} } from "./queries"

export async function ${pascal}Section() {
  const items = await get${pascal}()

  if (items.length === 0) {
    return <p>Nothing here yet.</p>
  }

  return (
    <ul aria-label="${pascal}">
      {items.map((item) => (
        <li key={item.id}>{item.name}</li>
      ))}
    </ul>
  )
}
`,
  "index.ts": `// The ${name} feature's public entry. Code outside features/${name} imports only from here.
export { create${pascal}Item } from "./actions"
export { ${pascal}Section } from "./${pascal}Section"
`,
}

for (const [file, content] of Object.entries(files)) {
  const target = path.join(dir, file)
  fs.mkdirSync(path.dirname(target), { recursive: true })
  fs.writeFileSync(target, content)
  console.log(`created features/${name}/${file}`)
}
console.log(`\nRender <${pascal}Section /> from a page in app/ by importing it from "@/features/${name}".`)
