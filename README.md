<h1 align="center">
  <picture>
    <source media="(max-width: 520px)" srcset="./.github/assets/project-logo-vertical.png">
    <img src="./.github/assets/readme.webp" width="100%" alt="Next.js Enterprise by Blazity. A starter for teams and coding agents.">
  </picture>
</h1>

<p align="center">
  <a href="https://github.com/Blazity/next-enterprise/generate"><strong>Use this template</strong></a>
  ·
  <a href="https://next-enterprise.blazity.com">Website</a>
  ·
  <a href="https://docs.blazity.com/next-enterprise">Docs</a>
</p>

<p align="center">
  <a href="https://vercel.com/new/git/external?repository-url=https://github.com/Blazity/next-enterprise"><img src="https://vercel.com/button" alt="Deploy with Vercel"></a>
</p>

A production-ready template for building enterprise applications with Next.js. This boilerplate provides a solid foundation with carefully selected technologies and ready-to-go infrastructure to help you develop high-quality applications efficiently.

**Built for teams that work with coding agents.** An agent reads a short guide for the kind of change it is making. Lint, types and tests then check the work. When a project lint rule fails, the error explains how to fix it and points to the relevant guide.

## Motivation

While most Next.js boilerplates focus on individual developer needs with excessive complexity, **next-enterprise** prioritizes strategic simplicity for enterprise teams. It offers a streamlined foundation with high-impact features that maximize developer productivity and accelerate time-to-market for business-critical applications.

> [!NOTE]
> **Blazity** is a group of Next.js architects. We help organizations architect, optimize, and deploy high-performance Next.js applications at scale. Contact us at [contact@blazity.com](mailto:contact@blazity.com) if you’d like to talk about your project.

## Start with a coding agent

Open Claude Code, Codex, Cursor or another coding agent in the folder where you keep your projects and paste this prompt.

```text
Clone https://github.com/Blazity/next-enterprise into a new folder, delete its Git history and turn it into my own project. Read its AGENTS.md first.
```

Describe the first feature in the same prompt if you already know what you want. The [first-project guide](agents/new-project.md) asks the agent to reuse your brief, replace the branding, build the feature and verify it.

### What the next agent picks up

[Next Enterprise guides](AGENTS.md) cover how to build the app. [Atlas](https://github.com/Blazity/atlas) keeps [project decisions](.ai/memory/README.md), [terms](.ai/LANGUAGE.md) and links to the checks that prove them. For example, a later change to routing can use the [health probe test](e2e/health.spec.ts) to check that existing deployment paths still work.

The starter includes the minimal Atlas workspace. No separate initialization is needed. The setup advisory is expected until the first project handoff. CI runs `pnpm exec atlas doctor` to check workspace structure. It cannot verify product behavior. Ordinary changes need no planning or review documents.

Read [AI Coding Agents](https://docs.blazity.com/next-enterprise/development/ai-agents) for more on the engineering guides.

To set it up by hand, go to [Run locally](#run-locally).

## What's included

| Area                 | What you get                                                                                                                 |
| -------------------- | ---------------------------------------------------------------------------------------------------------------------------- |
| **App**              | Next.js 16 App Router, React 19, strict TypeScript, Cache Components                                                         |
| **Interface**        | Tailwind CSS 4, Base UI, Storybook                                                                                           |
| **Forms and config** | next-safe-action, Zod, validated environment variables                                                                       |
| **Tests**            | Vitest, React Testing Library, Playwright                                                                                    |
| **Operations**       | OpenTelemetry, health check, bundle analysis on pull requests                                                                |
| **Dependencies**     | A [seven-day wait](pnpm-workspace.yaml) with one exception for `@blazity-atlas/core@0.7.0`, plus Renovate security updates |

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

## Check a change

```sh
pnpm exec atlas doctor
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

## Custom cloud infrastructure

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
