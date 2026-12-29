# New project

Use this once when turning a fresh copy into an app. Skip it when maintaining the starter itself.

## Before editing

Read [Atlas setup](../.ai/skills/atlas-setup/SKILL.md). The workspace is already installed in the repository. Run `pnpm install --frozen-lockfile`, check `pnpm exec atlas --version` against the skill and run `pnpm exec atlas doctor`. Follow the skill's version check before writing. A fresh copy has a pending setup advisory. Do not run `atlas init` again.

Use the brief and previous answers. Ask only for missing details that change the first feature, such as who can see its data. Reuse the project name and brand colours when supplied. If colours are unspecified, keep the current palette and say so.

## Build the first feature

- **History.** Keep the history of a repository created from the GitHub template. Replace a clone's history only when requested and only in the new copy. Ask if the target is unclear. Leave remotes and pushing to the owner.
- **Identity.** Replace the README, update the package name, the heading in `AGENTS.md`, the page metadata and its browser test. Define brand colours by role in [tailwind.css](../styles/tailwind.css).
- **Leftovers.** Remove `features/welcome`, the Blazity images, `graph.svg`, `.all-contributorsrc` and the `all-contributors-cli` package. Keep the engineering guides, Atlas workspace and skill links, lint rules, workflows and license.
- **First page.** Build the requested [feature](modules.md#start-a-feature) and render it in `app/page.tsx`. Use only supplied facts for product copy.

## Hand off to the next agent

Follow the setup skill's [verification guide](../.ai/skills/atlas-setup/verification.md) for one real user action. Run the nearest test first and check a case that should behave differently. Link the test from [project memory](../.ai/memory/README.md) with the constraint and its reason. Add a project skill only for non-obvious steps the test cannot cover. Record unfamiliar product terms in the [vocabulary](../.ai/LANGUAGE.md).

Check the page at phone and desktop widths and run the [project checks](../AGENTS.md#before-review). If verification is blocked, report the gap and leave setup pending. Otherwise finish Atlas setup, set `setupState` to `"configured"` in the [workspace config](../.ai/config.json), remove this guide and its index row, and rerun `pnpm exec atlas doctor`. Commit when authorized.

Report what changed, what you verified and what remains untested.
