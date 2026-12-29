# Tooling

## Configuration and dependencies

- Declare and validate variables in [env.mjs](../env.mjs). Map each in `runtimeEnv` and read it through `env`. Keep `process.env` access inside the configuration.
- Respect the seven-day release age in [pnpm-workspace.yaml](../pnpm-workspace.yaml). To patch a dependency, run `pnpm patch <package>`, edit the extracted copy and run `pnpm patch-commit <dir>`. Commit the patch in `patches/`, the `patchedDependencies` entry in `pnpm-workspace.yaml` and `pnpm-lock.yaml` together.

## Atlas

Keep the CLI and its managed skills on the same exact version. The [release-age exception](../pnpm-workspace.yaml) covers only `@blazity-atlas/core@0.7.0`. Remove that entry on the next upgrade. Keep the seven-day wait for new releases.

Use `pnpm exec atlas doctor` to inspect drift. For upgrades or repairs, follow [Atlas setup](../.ai/skills/atlas-setup/SKILL.md) from a clean worktree. Keep project skills separate from the managed copies. Review the CLI pin, managed files and workspace lock together.

## Formatting

Use braces for control flow and separate `if` statements from surrounding statements with blank lines. Run `pnpm prettier:fix` to apply the block fixes and Prettier to code. `pnpm format` also formats Markdown. CI checks the code with `pnpm prettier`. Standalone Prettier preserves blank lines but does not insert them.

## Lint

Fix the cause in code. Inline `eslint-disable` comments have no effect. If a rule genuinely cannot apply, scope the exception in `eslint.config.mjs` to the affected files and explain why.

Leave no TODO, FIXME, HACK or workaround notes. Resolve the cause or track it in an issue.

## Local tools

Installation and `pnpm typecheck` generate route types. In VS Code, select the workspace TypeScript version.

Where MCP is available, `next-devtools` reports routes, errors and compilation issues from `pnpm dev`, and `context7` provides library docs. Both are configured in [.mcp.json](../.mcp.json). Storybook's MCP addon serves component docs during `pnpm storybook`.
