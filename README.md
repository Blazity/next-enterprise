<h1 align="center">
  <picture>
    <source media="(max-width: 520px)" srcset="./.github/assets/project-logo-vertical.png">
    <img src="./.github/assets/readme.webp" width="100%" alt="Next.js Enterprise by Blazity. A starter for teams and coding agents.">
  </picture>
</h1>

<p align="center">
  <a href="https://github.com/Blazity/next-enterprise/generate"><strong>Use this template</strong></a>
  ·
  <a href="https://next-enterprise-landing.vercel.app">Website</a>
  ·
  <a href="https://docs.blazity.com/next-enterprise">Docs</a>
  ·
  <a href="https://vercel.com/new/git/external?repository-url=https://github.com/Blazity/next-enterprise">Deploy</a>
</p>

A production-ready template for building enterprise applications with Next.js. This boilerplate provides a solid foundation with carefully selected technologies and ready-to-go infrastructure to help you develop high-quality applications efficiently.

**Built for teams that work with coding agents.** An agent reads a short [guide](agents) for the kind of change it is making. Lint, types and tests then check the work, and the project's lint errors say how to fix it.

## Motivation

While most Next.js boilerplates focus on individual developer needs with excessive complexity, **next-enterprise** prioritizes strategic simplicity for enterprise teams. It offers a streamlined foundation with high-impact features that maximize developer productivity and accelerate time-to-market for business-critical applications.

> [!NOTE]
> **Blazity** is a group of Next.js architects. We help organizations architect, optimize, and deploy high-performance Next.js applications at scale. Contact us at [contact@blazity.com](mailto:contact@blazity.com) if you’d like to talk about your project.

## Start with a coding agent

Open Claude Code, Codex, Cursor or another coding agent in the folder where you keep your projects and paste this prompt.

```text
Clone https://github.com/Blazity/next-enterprise into a new folder, delete its Git history and turn it into my own project. Read its AGENTS.md first.
```

The agent asks what you are building and follows the [new project guide](agents/new-project.md). It replaces the Blazity branding, builds a first page and runs every check.

To set it up by hand, go to [Run locally](#run-locally).

## What's included

| Area                 | What you get                                                                                                                 |
| -------------------- | ---------------------------------------------------------------------------------------------------------------------------- |
| **App**              | Next.js 16 App Router, React 19, strict TypeScript, Cache Components                                                         |
| **Interface**        | Tailwind CSS 4, Base UI, Storybook                                                                                           |
| **Forms and config** | next-safe-action, Zod, validated environment variables                                                                       |
| **Tests**            | Vitest, React Testing Library, Playwright                                                                                    |
| **Operations**       | OpenTelemetry, health check, bundle analysis on pull requests                                                                |
| **Dependencies**     | A [seven-day wait](pnpm-workspace.yaml) before a new release can be installed, and Renovate pull requests for security fixes |

<details>
<summary><strong>All integrated features</strong></summary>

- [Next.js 16](https://nextjs.org/) - App Router with Turbopack, Cache Components and Partial Prefetching
- [Tailwind CSS v4](https://tailwindcss.com/) - Utility-first CSS framework for efficient UI development
- [ESLint 9](https://eslint.org/) with `eslint-config-next` and [Prettier](https://prettier.io/) - Code consistency and error prevention
- [Corepack](https://github.com/nodejs/corepack) & [pnpm](https://pnpm.io/) as the package manager - For project management without compromises
- [Strict TypeScript](https://www.typescriptlang.org/) - Enhanced type safety with carefully crafted config and [ts-reset](https://github.com/total-typescript/ts-reset) library
- [GitHub Actions](https://github.com/features/actions) - Pre-configured workflows for checks, browser tests and bundle size tracking
- Lighthouse performance score of 100 on desktop - Measured on the starter's own page
- [Bundle analyzer](https://nextjs.org/docs/app/guides/package-bundling) - `pnpm analyze` opens the Turbopack bundle analyzer
- Testing suite - [Vitest](https://vitest.dev), [React Testing Library](https://testing-library.com/react), and [Playwright](https://playwright.dev/) for comprehensive testing
- [Storybook 10](https://storybook.js.org/) - Component development, documentation, smoke and acceptance tests
- [Conventional commits](https://www.conventionalcommits.org/) - Standardized commit history management
- [Observability](https://opentelemetry.io/) - Open Telemetry integration
- [Health checks](https://kubernetes.io/docs/tasks/configure-pod-container/configure-liveness-readiness-startup-probes/) - Kubernetes-compatible monitoring
- [Base UI](https://base-ui.com/react/overview/quick-start) and [CVA](https://cva.style/) - Headless components and typed variants for your design system
- [Renovate BOT](https://docs.renovatebot.com/) - Automated security updates
- Component relationship tools - Graph for managing coupling and cohesion
- [T3 Env](https://env.t3.gg/) - Streamlined environment variable management

</details>

## Run locally

[Create a repository](https://github.com/Blazity/next-enterprise/generate) from the starter and clone it. Use the same versions as CI, [Node.js 24](.github/nodejs.version) and [pnpm 12](package.json).

```sh
pnpm install
pnpm dev
```

Open [localhost:3000](http://localhost:3000). No account, database or API key is required.

## Build your first feature

A feature is a folder named after what it does. Pages render its one public component, and everything else in the folder stays private.

<details>
<summary><strong>Add a pricing page by hand</strong></summary>

Start with the one component a page will render, in `features/pricing/components/pricing-section.tsx`.

```tsx
export function PricingSection() {
  return (
    <section aria-labelledby="pricing" className="mx-auto max-w-3xl px-6 py-20">
      <h1 id="pricing" className="font-heading text-4xl">
        Pricing
      </h1>
      <p className="mt-4">One plan, billed monthly.</p>
    </section>
  )
}
```

Give it an address in `app/pricing/page.tsx`, then open [localhost:3000/pricing](http://localhost:3000/pricing).

```tsx
import { PricingSection } from "@/features/pricing/components/pricing-section"

export default function PricingPage() {
  return <PricingSection />
}
```

That is a complete feature. Add a file when the work calls for it.

| When you need               | Add                               | Guide                                  |
| --------------------------- | --------------------------------- | -------------------------------------- |
| Data from the server        | `queries.ts`                      | [Server data](agents/server-data.md)   |
| A form that saves           | `actions.ts`                      | [Forms](agents/forms.md)               |
| Your own storage            | `repository.ts`                   | [Server data](agents/server-data.md)   |
| Another service's API       | `lib/api/<capability>.ts`         | [API clients](agents/api-clients.md)   |
| Live updates in the browser | Query options beside the API call | [Browser data](agents/browser-data.md) |

</details>

## How agents work here

1. **Project defaults.** [`AGENTS.md`](AGENTS.md) is short on purpose. It holds the defaults every change follows and sends the agent to the Next.js docs that ship with the installed version. [`CLAUDE.md`](CLAUDE.md) imports the same file.
2. **One guide per task.** The index in `AGENTS.md` matches each kind of change to a [task guide](agents), so the agent reads what the task needs and skips the rest.
3. **Checks that explain themselves.** When a change breaks a convention, the lint error says what to do instead.

Here a page reaches into a feature's private data module.

> Import this feature through `@/features/invoices/components/invoices-section`. Keep its other files private

```diff
- import { getInvoices } from "@/features/invoices/queries"
+ import { InvoicesSection } from "@/features/invoices/components/invoices-section"
```

Inline `eslint-disable` comments have no effect. An exception goes in [`eslint.config.mjs`](eslint.config.mjs) with its reason, where a reviewer will see it.

Claude Code also loads [`.mcp.json`](.mcp.json), which connects it to the running Next.js dev server and to library documentation. For other agents, add the same two servers to their MCP settings. Storybook's MCP addon serves component docs while it runs.

## Check a change

```sh
pnpm lint
pnpm prettier
pnpm typecheck
pnpm test --run
pnpm build
```

For browser tests, run `pnpm exec playwright install` once, then `pnpm e2e:headless`. [GitHub Actions](.github/workflows) runs the same checks on pull requests to `main`. Lint warnings fail them.

<details>
<summary><strong>More commands</strong></summary>

| Command             | What it does                                                  |
| ------------------- | ------------------------------------------------------------- |
| `pnpm prettier:fix` | Fix formatting.                                               |
| `pnpm storybook`    | Browse components at [localhost:6006](http://localhost:6006). |
| `pnpm test:watch`   | Rerun affected tests while you edit.                          |
| `pnpm e2e:ui`       | Debug browser tests in Playwright's UI.                       |
| `pnpm analyze`      | Inspect the application bundle.                               |
| `pnpm start`        | Serve the production build.                                   |

</details>

## Documentation

There is a separate documentation that explains its functionality, highlights core business values and technical decisions, provides guidelines for future development, and includes architectural diagrams.

We encourage you to [visit our docs (docs.blazity.com)](https://docs.blazity.com) to learn more

## Infrastructure and deployments

### Vercel

[![Deploy with Vercel](https://vercel.com/button)](https://vercel.com/new/git/external?repository-url=https://github.com/Blazity/next-enterprise)

### Custom cloud infrastructure

**next-enterprise** offers dedicated infrastructure as code (IaC) solutions built with Terraform, designed specifically for deploying Next.js applications based on our extensive experience working with enterprise clients.

Start with the [Terraform template](https://github.com/Blazity/next-enterprise-terraform), the [AWS deployment guide](https://docs.blazity.com/next-enterprise/deployments/amazon-web-services) or the [CLI quickstart](https://docs.blazity.com/next-enterprise/deployments/enterprise-cli).

- **AWS (Amazon Web Services)**
  - Automated provisioning of AWS infrastructure
  - Scalable & secure setup using:
    - VPC - Isolated network infrastructure
    - Elastic Container Service (ECS) - Container orchestration
    - Elastic Container Registry (ECR) - Container image storage
    - Application Load Balancer - Traffic distribution
    - S3 + CloudFront - Static asset delivery and caching
    - AWS WAF - Web Application Firewall protection
    - Redis Cluster - Caching
  - CI/CD ready - Continuous integration and deployment pipeline

_More coming soon._

## Team and maintenance

**next-enterprise** is backed and maintained by [Blazity](https://blazity.com), providing up to date security features and integrated feature updates.

### Active maintainers

- Jakub Jabłoński ([jjablonski-it](https://github.com/jjablonski-it)) - Head of Integrations
- Karol Chudzik ([iipanda](https://github.com/iipanda))

### All-time contributors

- Igor Klepacki ([neg4n](https://github.com/neg4n))
- Tomasz Czechowski ([tomaszczechowski](https://github.com/tomaszczechowski))
- Bart Stefanski ([bmstefanski](https://github.com/bmstefanski))

## License

[MIT](LICENSE)
