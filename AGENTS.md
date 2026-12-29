<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

# Next.js Enterprise Boilerplate

Run `pnpm install`, then `pnpm dev` at http://localhost:3000.

## Project defaults

- Give each destination a route in `app/`. Put shared navigation in a layout. Use `next/link` and `next/navigation`.
- Pages compose features. Keep related UI, reads, actions and rules together by capability. Shared `components/` and `lib/` never import features.
- Start with server reads and Server Actions. Use TanStack Query when the browser must manage shared, changing server data. Give each result one owner for refreshes.
- Call named operations from the UI. Keep service paths, payloads and cache keys out of components.
- Import directly through `@/`. Read configuration through `env.mjs`. Handle every promise.

## Engineering standards

Read only the guides that match the change. Combine rows as needed. For sessions or polling, read **Browser data**. If the poll calls a new endpoint, also read **API clients**.

| When you change                                | Read                                               |
| ---------------------------------------------- | -------------------------------------------------- |
| First app request in a fresh copy (start here) | [New project](agents/new-project.md)               |
| Routes, layouts or where work runs             | [Application design](agents/application-design.md) |
| Features, auth or shared module boundaries     | [Modules](agents/modules.md)                       |
| Service calls, payloads or API errors          | [API clients](agents/api-clients.md)               |
| Storage, server reads or cache tags            | [Server data](agents/server-data.md)               |
| Form submission, validation or Server Actions  | [Forms](agents/forms.md)                           |
| Shared client queries, polling or invalidation | [Browser data](agents/browser-data.md)             |
| Suspense, skeletons or refresh feedback        | [Loading states](agents/loading.md)                |
| State, URL params, hooks, effects or timers    | [Interactions](agents/interactions.md)             |
| Component markup, styling or stories           | [Components](agents/components.md)                 |
| Images, sizing or preloading                   | [Images](agents/images.md)                         |
| Formatting, lint, env, dependencies or tools   | [Tooling](agents/tooling.md)                       |

Run Atlas commands from the repository root with `pnpm exec atlas`, including commands in skills.

- When a product decision or verification step changes, use [Atlas setup](.ai/skills/atlas-setup/SKILL.md) for a focused refresh. Keep engineering rules in the guides above. Routine edits need no new record.
- For [context cleanup](.ai/skills/atlas-compact/SKILL.md), include files the user names even if doctor flags none.

## Before review

Test what a user or caller would notice if the change broke. Skip assertions that only repeat markup, class lists or copy. Comment on constraints a reader cannot infer from the code.

Run `pnpm exec atlas doctor`, `pnpm lint` (zero warnings), `pnpm prettier`, `pnpm typecheck`, `pnpm test --run` and `pnpm build`. For page or route changes, also run `pnpm e2e:headless`.

<!-- BEGIN ATLAS: artifact-paths -->

## Project context

When a project decision affects the task, follow its entry in the [memory index](.ai/memory/README.md). Consult the [vocabulary](.ai/LANGUAGE.md) when a term matters.

For behavior changes, run the relevant existing check within the task's permissions. Apply accepted amendments. Check every original requirement against observed behavior, including a counterexample. State any unverified scope. Report missing requirements or conflicts before changing expectations.

Use the [workspace config](.ai/config.json) to route new records through enabled paths and aliases. Leave disabled paths unused. Edit existing records in place. Move documents only with explicit approval.

Record each decision once, with its reason and source. Omit personal details, private discussions and absolute local paths.

<!-- END ATLAS: artifact-paths -->
