
# [Next.js Enterprise Boilerplate](https://blazity.com/open-source/nextjs-enterprise-boilerplate) 

A production-ready template for building enterprise applications with Next.js. This boilerplate provides a solid foundation with carefully selected technologies and ready-to-go infrastructure to help you develop high-quality applications efficiently.

## Motivation

While most Next.js boilerplates focus on individual developer needs with excessive complexity, **next-enterprise** prioritizes strategic simplicity for enterprise teams. It offers a streamlined foundation with high-impact features that maximize developer productivity and accelerate time-to-market for business-critical applications.

<a href="https://blazity.com/">
<picture>
  <source media="(prefers-color-scheme: dark)" srcset="/assets/blazity-logo-dark.svg">
  <source media="(prefers-color-scheme: light)" srcset="/assets/blazity-logo-light.svg">
  <img alt="Logo" align="right" height="80" src="/assets/blazity-logo-light.svg">
</picture>
</a>

> [!NOTE]
> **Blazity** is a group of Next.js architects. We help organizations architect, optimize, and deploy high-performance Next.js applications at scale. Contact us at [contact@blazity.com](https://blazity.com) if you’d like to talk about your project.



## Documentation

There is a separate documentation that explains its functionality, highlights core business values and technical decisions, provides guidelines for future development, and includes architectural diagrams.

We encourage you to [visit our docs (docs.blazity.com)](https://docs.blazity.com) to learn more

## Integrated features

### Boilerplate
With this template you will get all the boilerplate features included:

* [Next.js 16](https://nextjs.org/) - App Router with Turbopack, Cache Components and Partial Prefetching
* [Tailwind CSS v4](https://tailwindcss.com/) - Utility-first CSS framework for efficient UI development
* [ESLint 9](https://eslint.org/) with `eslint-config-next` and [Prettier](https://prettier.io/) - Code consistency and error prevention
* [Corepack](https://github.com/nodejs/corepack) & [pnpm](https://pnpm.io/) as the package manager - For project management without compromises 
* [Strict TypeScript](https://www.typescriptlang.org/) - Enhanced type safety with carefully crafted config and [ts-reset](https://github.com/total-typescript/ts-reset) library
* [GitHub Actions](https://github.com/features/actions) - Pre-configured workflows including bundle size and performance tracking
* Perfect Lighthouse score - Optimized performance metrics
* [Bundle analyzer](https://nextjs.org/docs/app/guides/package-bundling) - `pnpm analyze` opens the Turbopack bundle analyzer
* Testing suite - [Vitest](https://vitest.dev), [React Testing Library](https://testing-library.com/react), and [Playwright](https://playwright.dev/) for comprehensive testing
* [Storybook 10](https://storybook.js.org/) - Component development and documentation
* Advanced testing - Smoke and acceptance testing capabilities
* [Conventional commits](https://www.conventionalcommits.org/) - Standardized commit history management
* [Observability](https://opentelemetry.io/) - Open Telemetry integration
* [Absolute imports](https://nextjs.org/docs/advanced-features/module-path-aliases) - Simplified import structure
* [Health checks](https://kubernetes.io/docs/tasks/configure-pod-container/configure-liveness-readiness-startup-probes/) - Kubernetes-compatible monitoring
* [Base UI](https://base-ui.com/react/overview/quick-start) - Headless components for customization
* [CVA](http://cva.style/) (Class Variance Authority) - Consistent design system creation
* [Renovate BOT](https://www.whitesourcesoftware.com/free-developer-tools/renovate) - Automated dependency and security updates
* Component relationship tools - Graph for managing coupling and cohesion
* [Semantic Release](https://github.com/semantic-release/semantic-release) - Automated changelog generation
* [T3 Env](https://env.t3.gg/) - Streamlined environment variable management

### Conventions, enforced by lint

The starter takes one approach to each common task and checks it with ESLint, so people and coding agents write code the same way:

* **Feature folders** - run `pnpm gen feature team-members` to scaffold a feature. Its public component lives in `features/team-members/components/team-members-section.tsx`. Import it directly. Actions, queries, cache tags and the repository stay private to the feature.
* **Server actions** - built with [next-safe-action](https://next-safe-action.dev/) and a zod schema, only in `features/<name>/actions.ts`, and submitted by forms through its `useStateAction` hook.
* **Images** - one `Image` component wraps `next/image` with the same props, plus a `native` escape hatch that records why an image skips the optimizer; plain `<img>` and CSS background photos are lint errors, and `unoptimized` is not a prop.
* **Styling** - `cn()` for computed class names and theme colours only.
* **No timers in product code** - `setTimeout` and friends are lint errors in `app/` and `features/`, where they usually patch over a state problem; a real need goes through a named hook in `lib/`.
* **Boundaries** - use `@/` imports throughout application code and kebab-case filenames for components and hooks. Shared modules never import features. Read environment variables through `env.mjs`.
* **No local exceptions** - inline `eslint-disable` comments have no effect, so every exception sits in `eslint.config.mjs` with its reason, and TODO, FIXME, HACK or workaround notes are lint errors.

`pnpm lint` fails on warnings as well as errors. See `AGENTS.md` for the full list.

### Try the Notes example

Run `pnpm install` and `pnpm dev`, then open [/notes](http://localhost:3000/notes). Installation generates route types. In VS Code, select the workspace TypeScript version when prompted.

The list renders on the server. Server actions validate submissions and refresh cached reads. Expected rejections use a typed `ActionOutcome` so the form can restore a rejected title. Copy uses the browser clipboard.

**This demo is public and temporary.** Anyone reaching the same server process can read or delete its notes. Different instances can show different lists, and restarts clear them. The generator uses the same in-memory pattern. Before storing real data, add access checks, durable storage and a cache policy appropriate for that data. To remove the demo, delete `app/notes/`, `features/notes/` and `e2e/notes.spec.ts`.

### AI coding agents

The repository is set up for coding agents such as Claude Code, Codex and Cursor:

* `AGENTS.md` - Project instructions, plus the block Next.js maintains that points agents at the docs bundled with the installed version (`node_modules/next/dist/docs/`). `CLAUDE.md` imports it.
* `.mcp.json` - The [Next.js DevTools MCP server](https://nextjs.org/docs/app/guides/mcp), which gives agents the running dev server's routes, errors and compilation issues, and [Context7](https://context7.com/) for documentation of other libraries.
* Storybook's MCP addon - Component documentation for agents while Storybook runs.

### Infrastructure & deployments

#### Vercel

Easily deploy your Next.js app with [Vercel](https://vercel.com/new?utm_medium=default-template&filter=next.js&utm_source=github&utm_campaign=next-enterprise) by clicking the button below:

[![Vercel](https://vercel.com/button)](https://vercel.com/new/git/external?repository-url=https://github.com/Blazity/next-enterprise)

#### Custom cloud infrastructure

**next-enterprise** offers dedicated infrastructure as code (IaC) solutions built with Terraform, designed specifically for deploying Next.js applications based on our extensive experience working with enterprise clients.

Learn more in our [documentation (docs.blazity.com)][docs] how to quickstart with the deployments using simple CLI.

#### Available cloud providers and theirs features:

* **AWS (Amazon Web Services)**
  * Automated provisioning of AWS infrastructure
  * Scalable & secure setup using:
     * VPC - Isolated network infrastructure
     * Elastic Container Service (ECS) - Container orchestration
     * Elastic Container Registry (ECR) - Container image storage
     * Application Load Balancer - Traffic distribution
     * S3 + CloudFront - Static asset delivery and caching
     * AWS WAF - Web Application Firewall protection
     * Redis Cluster - Caching
  * CI/CD ready - Continuous integration and deployment pipeline

*... more coming soon*

### Team & maintenance

**next-enterprise** is backed and maintained by [Blazity](https://blazity.com), providing up to date security features and integrated feature updates.

#### Active maintainers

- Igor Klepacki ([neg4n](https://github.com/neg4n)) - Open Source Software Developer
- Tomasz Czechowski ([tomaszczechowski](https://github.com/tomaszczechowski)) - Solutions Architect & DevOps
- Jakub Jabłoński ([jjablonski-it](https://github.com/jjablonski-it)) - Head of Integrations

#### All-time contributors
[bmstefanski](https://github.com/bmstefanski)

## License

MIT


[docs]: https://docs.blazity.com/next-enterprise/deployments/enterprise-cli
