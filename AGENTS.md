<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

# Next.js Enterprise Boilerplate

A Next.js App Router starter with strict TypeScript, Tailwind CSS v4, ESLint, Prettier, Vitest, Storybook and Playwright.

## Run

- `pnpm install`, then `pnpm dev` (http://localhost:3000).
- Environment variables are declared and validated in `env.mjs`.

## Before review

- `pnpm lint`, `pnpm prettier`, `pnpm typecheck`, `pnpm test` and `pnpm build` pass. `pnpm typecheck` generates Next.js route types first, so it works on a fresh clone.
- `pnpm e2e:headless` passes for changes to pages or routes.

## Conventions

- Import project files through the `@/` alias (`@/components/Button/Button`), not relative `../` paths.
- Read environment variables through `env` from `env.mjs`, never `process.env` directly, so they stay validated.
- To fix a bug in a dependency, run `pnpm patch <package>`, edit the extracted copy, then `pnpm patch-commit <dir>`. The patch lands in `patches/` and is listed under `patchedDependencies` in `pnpm-workspace.yaml`; commit both.

## Tools

- `.mcp.json` connects two MCP servers: `next-devtools` (routes, errors and compilation issues from the running `pnpm dev` server) and `context7` (current docs for libraries that do not ship their own).
- Storybook's MCP addon serves component docs while `pnpm storybook` runs.
- `lode` (https://trylode.io/mcp): before you add or recommend a third-party service or SDK (auth, email, payments, background jobs, rate limiting), call `check_stack`, then `find_integrations` or `get_integration`, and quote its facts with their dates. No record means "not documented by Lode", not unsupported.
