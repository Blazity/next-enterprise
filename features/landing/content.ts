// Copy and data for the landing page. Every claim here describes something in this repository.

export const REPOSITORY_URL = "https://github.com/Blazity/next-enterprise"
export const DEPLOY_URL =
  "https://vercel.com/new/git/external?repository-url=https://github.com/Blazity/next-enterprise"
export const DOCS_URL = "https://docs.blazity.com"
export const AI_WORKFLOW_URL = "https://blazity.com/solutions/ai-workflow"
export const ATLAS_URL = "https://blazity.com/atlas"

export const AGENT_SETUP = [
  {
    title: "AGENTS.md",
    description:
      "The project's rules in one file, plus the block Next.js maintains that points to the docs bundled with the installed version, so an agent reads the docs for the Next.js it is running.",
  },
  {
    title: "MCP servers",
    description:
      "Next.js DevTools gives the agent the running dev server's routes, errors and compile issues. Context7 covers other libraries, and Storybook serves the component docs.",
  },
  {
    title: "A feature generator",
    description:
      "pnpm gen feature invoices scaffolds a store, a cached query, a form action, a component and a passing test, in the shape the lint rules expect.",
  },
  {
    title: "A working example",
    description:
      "features/notes shows every pattern end to end. Agents copy what they see, so the example is the pattern.",
  },
] as const

// The example feature's files and the one job each has.
export const FEATURE_FILES = [
  { file: "index.ts", role: "The only file other code imports" },
  { file: "actions.ts", role: "Form actions, validated with zod" },
  { file: "queries.ts", role: "Cached, server-only reads" },
  { file: "store.ts", role: "The data, behind async functions" },
  { file: "tags.ts", role: "Cache tags the actions update" },
  { file: "CreateNoteForm.tsx", role: "A form that posts the action" },
  { file: "store.test.ts", role: "Tests beside the code" },
] as const

export const CONVENTIONS = [
  {
    task: "Server actions",
    way: "next-safe-action and a zod schema in the feature's actions.ts, submitted by a form",
    rule: "project/use-server-location",
  },
  {
    task: "Reading data",
    way: "In a server component, through the feature's queries.ts. Never fetched from an effect",
    rule: "project/no-effect-data-fetch",
  },
  {
    task: "Images",
    way: "One Img component over next/image, with a recorded reason when an image skips the optimizer",
    rule: "project/no-raw-img",
  },
  {
    task: "Styling",
    way: "cn() for computed class names, and colours only from the theme",
    rule: "project/no-hex-color-class",
  },
  {
    task: "Boundaries",
    way: "Features are imported through their entry file, shared code never imports a feature, env is read in one module",
    rule: "no-restricted-imports",
  },
  {
    task: "Exceptions",
    way: "Written in eslint.config.mjs with the reason. An inline eslint-disable comment has no effect",
    rule: "project/no-lint-directive",
  },
] as const

export const GATES = [
  { name: "Lint", command: "pnpm lint", detail: "Warnings fail too" },
  { name: "Types", command: "pnpm typecheck", detail: "Strict TypeScript with ts-reset" },
  { name: "Unit tests", command: "pnpm test", detail: "Vitest and React Testing Library" },
  { name: "Component tests", command: "pnpm test-storybook", detail: "Every Storybook story" },
  { name: "Browser journeys", command: "pnpm e2e:headless", detail: "Playwright in Chromium, Firefox and WebKit" },
  {
    name: "Bundle size",
    command: "Bundle analysis workflow",
    detail: "Compared with the base branch on every pull request",
  },
] as const

export const FACTORY_STEPS = [
  { label: "Ticket", detail: "From your tracker", ours: false },
  { label: "Agent run", detail: "Reads AGENTS.md, writes the change", ours: false },
  { label: "Pull request", detail: "Opened by the agent", ours: false },
  { label: "Gates", detail: "Lint, types, tests, journeys", ours: true },
  { label: "Approval", detail: "A person reviews a green PR", ours: false },
  { label: "Deploy", detail: "Vercel or AWS", ours: false },
] as const

export const STACK = [
  {
    group: "Framework",
    items: [
      "Next.js 16 with Turbopack, Cache Components and Partial Prefetching",
      "React 19",
      "Strict TypeScript with ts-reset",
      "Tailwind CSS v4",
    ],
  },
  {
    group: "Testing",
    items: ["Vitest and React Testing Library", "Playwright", "Storybook 10 with its test runner"],
  },
  {
    group: "Operations",
    items: [
      "OpenTelemetry",
      "Kubernetes-compatible health checks",
      "GitHub Actions for checks, journeys and bundle size",
      "Renovate for security updates",
      "Environment variables validated with T3 Env",
    ],
  },
  {
    group: "Interface",
    items: ["Radix UI primitives", "CVA for component variants", "Theme tokens in one stylesheet"],
  },
] as const
