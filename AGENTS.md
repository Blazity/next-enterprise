<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

# Next.js Enterprise Boilerplate

Run `pnpm install`, then `pnpm dev` at http://localhost:3000.

## Project defaults

- Pages in `app/` compose features. Keep reads and actions in the feature. Shared `components/` and `lib/` never import features.
- Start with server reads and Server Actions. Use TanStack Query when the browser must manage shared, changing server data. Give each result one owner for refreshes.
- Call named operations from the UI. Keep service paths, payloads and cache keys out of components.
- Import directly through `@/`. Read configuration through `env.mjs`. Handle every promise.

## Engineering standards

Read only the guides that match the change. Combine rows as needed. For polling, read **Browser data**. If the poll calls a new endpoint, also read **API clients**.

| When you change                                | Read                                               |
| ---------------------------------------------- | -------------------------------------------------- |
| Application type or where work runs            | [Application design](agents/application-design.md) |
| New features, module boundaries or shared code | [Modules](agents/modules.md)                       |
| Service calls, payloads or API errors          | [API clients](agents/api-clients.md)               |
| Storage, server reads or cache tags            | [Server data](agents/server-data.md)               |
| Form submission, validation or Server Actions  | [Forms](agents/forms.md)                           |
| Shared client queries, polling or invalidation | [Browser data](agents/browser-data.md)             |
| Suspense, skeletons or refresh feedback        | [Loading states](agents/loading.md)                |
| State, hooks, effects or timers                | [Interactions](agents/interactions.md)             |
| Component markup, styling or stories           | [Components](agents/components.md)                 |
| Images, sizing or preloading                   | [Images](agents/images.md)                         |
| Environment, dependencies, lint or dev tools   | [Tooling](agents/tooling.md)                       |

## Before review

Test the changed behaviour. Run `pnpm lint` (zero warnings), `pnpm prettier`, `pnpm typecheck`, `pnpm test --run` and `pnpm build`. For page or route changes, also run `pnpm e2e:headless`.
