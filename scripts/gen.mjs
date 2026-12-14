#!/usr/bin/env node
/**
 * Scaffolds project code in the shape the lint rules expect.
 *
 *   pnpm gen feature <name>   creates features/<name>/ with a repository, cache tags, a cached query, a form
 *                             action, a public server component and a passing unit test.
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
  "repository.ts": `import "server-only"

/**
 * ${pascal} are kept in memory, per server process. The functions are async and are the only way to reach
 * the data, so a database client can replace the Map without changing their callers.
 */
export type ${pascal}Item = Readonly<{
  id: string
  name: string
}>

const items = new Map<string, ${pascal}Item>()

export async function list${pascal}(): Promise<${pascal}Item[]> {
  return [...items.values()]
}

export async function add${pascal}Item(name: string): Promise<${pascal}Item | null> {
  if (items.size >= 100) return null
  const item: ${pascal}Item = { id: crypto.randomUUID(), name }
  items.set(item.id, item)
  return item
}
`,
  "repository.test.ts": `import { describe, expect, it } from "vitest"

import { add${pascal}Item, list${pascal} } from "@/features/${name}/repository"

describe("${name} repository", () => {
  it("lists added items", async () => {
    const item = await add${pascal}Item("First")

    expect(await list${pascal}()).toContainEqual(item)
  })
})
`,
  "queries.ts": `import "server-only"

import { cacheLife, cacheTag } from "next/cache"

import { list${pascal} } from "@/features/${name}/repository"
import { ${tag} } from "@/features/${name}/tags"

/**
 * Cached until an action updates the tag, which is correct only while this feature's actions are the one
 * way the data changes. If something else can change it, give the read a short \`cacheLife\`, or leave out
 * \`"use cache"\` and call \`await connection()\` to read it on every request.
 */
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

import { add${pascal}Item } from "@/features/${name}/repository"
import { ${tag} } from "@/features/${name}/tags"
import { actionClient, type ActionOutcome, formErrors, formInput } from "@/lib/safe-action"

const create${pascal}ItemSchema = z.object({
  name: z.string().trim().min(1, "Enter a name.").max(120),
})

type CreateOutcome = ActionOutcome<"full", z.infer<typeof create${pascal}ItemSchema>>

// Submit it from a form: const { formAction, isPending, result } = useStateAction(create${pascal}Item)
export const create${pascal}Item = actionClient
  .inputSchema(formInput(create${pascal}ItemSchema), { handleValidationErrorsShape: formErrors })
  .stateAction(async ({ parsedInput }): Promise<CreateOutcome> => {
    const item = await add${pascal}Item(parsedInput.name)
    if (!item) return { ok: false, reason: "full", values: parsedInput }
    updateTag(${tag})
    return { ok: true }
  })
`,
  [`components/${name}-section.tsx`]: `import { get${pascal} } from "@/features/${name}/queries"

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
}

for (const [file, content] of Object.entries(files)) {
  const target = path.join(dir, file)
  fs.mkdirSync(path.dirname(target), { recursive: true })
  fs.writeFileSync(target, content)
  console.log(`created features/${name}/${file}`)
}
console.log(
  `\nRender <${pascal}Section /> from a page in app/ by importing it from "@/features/${name}/components/${name}-section".`
)
