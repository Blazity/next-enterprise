# Project memory

- **Health probes.** Deployment probes may use any of the [existing paths](../../next.config.ts). Each must reach the running [handler](../../app/api/health/route.ts) directly. A redirect or a cached response can hide whether the server is alive. Run the [probe test](../../e2e/health.spec.ts) with `pnpm exec playwright test e2e/health.spec.ts --project=chromium`.

Keep one entry per decision. Link its reason and the relevant code or check. Update it when the decision changes.
