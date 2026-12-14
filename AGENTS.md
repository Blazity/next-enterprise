<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

# Next.js Enterprise Boilerplate

A Next.js App Router starter with strict TypeScript, Tailwind CSS v4, ESLint, Prettier, Vitest, Storybook and Playwright.

## Run

- `pnpm install`, then `pnpm dev` (http://localhost:3000).
- Installation generates route types. In VS Code, choose the workspace TypeScript version when prompted. Environment variables are declared and validated in `env.mjs`.

## Before review

- `pnpm lint`, `pnpm prettier`, `pnpm typecheck`, `pnpm test` and `pnpm build` pass. `pnpm typecheck` generates Next.js route types first, so it works on a fresh clone.
- `pnpm e2e:headless` passes for changes to pages or routes.

## Structure

- `app/` holds routes only. A page composes features and shared components; it does not read data or define actions.
- `features/<name>/` holds one domain feature, with UI in `components/` and server modules at the feature root. Create one with `pnpm gen feature <name>`, then edit it:
  - `components/<name>-section.tsx` defines the public component. Import it directly, for example `import { NotesSection } from "@/features/notes/components/notes-section"`. Other files are private to the feature. Do not create barrels or re-export imports.
  - `actions.ts` is the only place for `"use server"`. Build each action with `actionClient`, `formInput` and `formErrors` from `@/lib/safe-action` and a zod schema, as a `.stateAction(...)`, and call `updateTag` for the cache tags it changes.
  - A form submits it: `const { formAction, isPending, result } = useStateAction(action)` from `next-safe-action/hooks` and `<form action={formAction}>`, never `onSubmit` with `preventDefault`. React replays a submit made before the page's scripts load; the form does not work with JavaScript switched off. For something to do after the action, pass `onSuccess` or `onError` to the hook. Show `result.validationErrors.fieldErrors.<field>` under the field and give the field `defaultValue={result.validationErrors?.values.<field>}`, because a form resets after every submit; an action that turns valid input down returns the values with that outcome for the same reason.
  - An outcome the form is expected to handle (a duplicate, a full list) uses `ActionOutcome<Reason, Values>` from `@/lib/safe-action`. Return `{ ok: true }` or `{ ok: false, reason: "full", values: { title } }`. Only restore fields safe to send back to the browser. Throw `ActionError` only when the action cannot go on and the user should know why; other errors are logged and shown as a generic message.
  - `queries.ts` holds server-only reads. Cache a read with `"use cache"`, `cacheTag` and `cacheLife("max")` only when this feature's actions are the one way the data changes. Data that something else can change (another service, a provider, a shared database) gets a short `cacheLife`, or no `"use cache"` and `await connection()` to be read on every request. Cached reads run during `next build`, so whatever they read must be reachable at build time.
  - `tags.ts` holds the feature's cache tags (a `"use server"` file may only export async functions).
  - `repository.ts` owns server data access. The example and generator keep data in memory. All visitors to a process share its list, instances can diverge and restarts lose data. Use durable storage with access checks for real data.
- `components/` and `lib/` are shared code and never import a feature.
- `features/notes` is a working example of all of the above. To remove it, delete `features/notes/`, `app/notes/` and `e2e/notes.spec.ts`.

## Conventions

ESLint enforces these; its messages say what to do instead. `pnpm lint` fails on warnings too.

- Import application modules through `@/` even within a feature, including in its tests and stories.
- Read environment variables through `env` from `env.mjs`, never `process.env` directly, so they stay validated.
- Use kebab-case filenames for components, hooks and feature modules. Keep tests and stories beside the component (`button.tsx`, `button.test.tsx`, `button.stories.tsx`). Use PascalCase for component exports.
- Render images with `<Image>` from `@/components/image`; it takes the props of `next/image` except `unoptimized`. Pass `sizes` when the image uses `fill` or CSS makes it responsive, so the browser does not download a screen-wide file. Use `loading="eager"` for an image visible on first paint, and `preload` only for the single largest image on the page. An image that must skip the optimizer needs `native` with the reason, and is then a plain `<img>`.
- Build class names from more than one string with `cn()` from the `cn` package (`import { cn } from "cn"`), not template literals.
- Use theme colours (`styles/tailwind.css`, `@theme`), not hex values in classes.
- Await or handle every promise.
- Use an effect only to synchronize with something outside React, such as a browser API or a third-party widget. Read data in a server component through the feature's `queries.ts`, and run actions from the event handler that triggers them; lint rejects fetches and action calls inside effects in `app/` and `features/`.
- No timers (`setTimeout`, `setInterval`, `requestAnimationFrame`, `requestIdleCallback`) in `app/` or `features/`. Derive state during render, use `useTransition`, `useOptimistic` or `useDeferredValue`, and CSS for visual delays; a feature that truly needs a timer uses a named hook from `lib/`.
- Fix a lint error in the code. Inline `eslint-disable` comments have no effect; an exception is a block in `eslint.config.mjs` for the files that need it, with the reason.
- Leave no TODO, FIXME, HACK or workaround notes. Fix the cause in the same change or track it as an issue; a comment only says why the code is as it is.
- Shared hooks live in `lib/`. Name the function in camelCase and the file in kebab-case, for example `useCopy` in `use-copy.ts` for clipboard feedback. Reuse `useTimedFlag` for a state that reverts after a moment ("Copied"), `useDebouncedCallback` to wait for a pause in typing. A message that only has to disappear is hidden with a CSS animation, not a timer.
- To fix a bug in a dependency, run `pnpm patch <package>`, edit the extracted copy, then `pnpm patch-commit <dir>`. The patch lands in `patches/`, is listed under `patchedDependencies` in `pnpm-workspace.yaml` and is recorded in `pnpm-lock.yaml`; commit all three.

## Tools

- `.mcp.json` connects two MCP servers: `next-devtools` (routes, errors and compilation issues from the running `pnpm dev` server) and `context7` (current docs for libraries that do not ship their own).
- Storybook's MCP addon serves component docs while `pnpm storybook` runs.
