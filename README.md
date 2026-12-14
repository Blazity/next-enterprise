<h1 align="center">
  <picture>
    <source media="(max-width: 520px)" srcset="./.github/assets/project-logo-vertical.png">
    <img src="./.github/assets/readme.webp" width="100%" alt="Next.js Enterprise by Blazity. A starter for teams and coding agents.">
  </picture>
</h1>

<p align="center">
  <a href="https://github.com/Blazity/next-enterprise/generate"><strong>Use this template</strong></a>
  ·
  <a href="https://next-enterprise.vercel.app/notes">Demo</a>
  ·
  <a href="https://docs.blazity.com/next-enterprise">Docs</a>
  ·
  <a href="https://vercel.com/new/git/external?repository-url=https://github.com/Blazity/next-enterprise">Deploy</a>
</p>

[**Next.js Enterprise**](https://www.blazity.com/solutions/next-enterprise) is a Next.js 16 App Router starter with React 19, strict TypeScript and Tailwind CSS 4. The feature generator, [agent instructions](AGENTS.md) and ESLint rules give developers and coding agents one way to organize each feature.

## Run locally

Create a repository from the template and clone it. In the project directory, use the same versions as CI, [Node.js 24.22.3](.github/nodejs.version) and [pnpm 12.23.0](package.json).

```sh
pnpm install
pnpm dev
```

Open [localhost:3000](http://localhost:3000) or try [Notes](http://localhost:3000/notes). No account, database or API key is required.

Installation generates Next.js route types. In VS Code, select the workspace TypeScript version when prompted.

## Build your first feature

```sh
pnpm gen feature team-members
```

The generator creates `features/team-members/`. To expose it at `/team`, add this page in `app/team/page.tsx`.

```tsx
import { TeamMembersSection } from "@/features/team-members/components/team-members-section"

export default function TeamPage() {
  return <TeamMembersSection />
}
```

Open [localhost:3000/team](http://localhost:3000/team). You should see “Nothing here yet.” To add a form, follow the [Notes example](features/notes).

| Module | What goes here |
| --- | --- |
| [`components/`](features/notes/components) | The public `<name>-section.tsx` component, forms and supporting UI. |
| [`actions.ts`](features/notes/actions.ts) | Server actions, Zod validation and cache invalidation. |
| [`queries.ts`](features/notes/queries.ts) | Server reads and their cache lifetimes. |
| [`tags.ts`](features/notes/tags.ts) | Cache tags shared by queries and actions. |
| [`repository.ts`](features/notes/repository.ts) | Async functions that read and write data. |

> [!IMPORTANT]
> **Notes is a public, temporary demo.** Anyone reaching the same server process can read or delete its notes. Instances can show different lists, and restarts clear them. Generated features also start in memory. Add durable storage and access checks before accepting real data.

<details>
<summary><strong>Follow a note from submit to screen</strong></summary>

1. The [form](features/notes/components/create-note-form.tsx) submits through `useStateAction` from `next-safe-action`. It keeps the title read-only while the request is pending.
2. The [action](features/notes/actions.ts) validates the title and asks the repository to save it. A full list returns a typed [`ActionOutcome`](lib/safe-action.ts) with the rejected title so the user can try again.
3. On success, `updateTag` expires the cached list. The [list](features/notes/components/notes-list.tsx) renders the new result on the server.

Only use `cacheLife("max")` when every write goes through actions that invalidate the tag. For data another service can change, use a shorter lifetime or read it per request.

To remove the example, delete `app/notes/`, `features/notes/` and `e2e/notes.spec.ts`.

</details>

## Work with a coding agent

Start with [`AGENTS.md`](AGENTS.md). [`CLAUDE.md`](CLAUDE.md) imports the same instructions. The guide points agents to the Next.js documentation shipped with the installed version.

If a page imports a private repository, [ESLint](lint/structure.mjs) points to the feature’s public entry. For example, the Notes page imports the component that renders the list.

```diff
- import { listNotes } from "@/features/notes/repository"
+ import { NotesSection } from "@/features/notes/components/notes-section"
```

- **Imports** use `@/` throughout application code. Components and hooks use kebab-case filenames. Shared [components](components) and [helpers](lib) cannot import features.
- **UI** uses Base UI primitives, theme tokens from [Tailwind](styles/tailwind.css) and the [Image wrapper](components/image.tsx). Skipping optimization requires a reason.
- **Configuration** lives in [`env.mjs`](env.mjs). [pnpm](pnpm-workspace.yaml) requires dependency releases to be at least seven days old.
- **Agent tools** include [Next.js DevTools and Context7](.mcp.json). [Storybook](.storybook/main.ts) provides component documentation through its MCP addon.

## Check a change

```sh
pnpm lint
pnpm prettier
pnpm typecheck
pnpm test --run
pnpm build
```

For browser tests, run `pnpm exec playwright install` once, then `pnpm e2e:headless`. Playwright starts the development server if needed. Set `PLAYWRIGHT_PORT` when you have another checkout running.

[GitHub Actions](.github/workflows) checks pull requests with ESLint, Prettier, TypeScript, Vitest, Storybook and Playwright. Lint warnings fail the check. The bundle workflow compares production builds when the base branch has a saved report.

<details>
<summary><strong>More development commands</strong></summary>

| Command | What it does |
| --- | --- |
| `pnpm storybook` | Browse components and stories at [localhost:6006](http://localhost:6006). |
| `pnpm test:watch` | Rerun affected Vitest tests while editing. |
| `pnpm e2e:ui` | Debug browser tests in Playwright UI mode. |
| `pnpm analyze` | Inspect the application bundle. |
| `pnpm start` | Serve the production build after `pnpm build`. |

</details>

## Deploy

[Deploy to Vercel](https://vercel.com/new/git/external?repository-url=https://github.com/Blazity/next-enterprise) or use the separate [AWS Terraform template](https://github.com/Blazity/next-enterprise-terraform) and [deployment guide](https://docs.blazity.com/next-enterprise/deployments/amazon-web-services).

For a running instance, [`GET /api/health`](app/api/health/route.ts) returns `{ "status": "ok" }`. [`instrumentation.ts`](instrumentation.ts) registers OpenTelemetry.

## Maintainers

[Blazity](https://www.blazity.com/) maintains Next.js Enterprise. [Contact the team](mailto:contact@blazity.com) for help with a production project.

- Igor Klepacki ([neg4n](https://github.com/neg4n)) - Open Source Software Developer
- Tomasz Czechowski ([tomaszczechowski](https://github.com/tomaszczechowski)) - Solutions Architect & DevOps
- Jakub Jabłoński ([jjablonski-it](https://github.com/jjablonski-it)) - Head of Integrations

**All-time contributors**

[bmstefanski](https://github.com/bmstefanski)

## License

[MIT](LICENSE)
