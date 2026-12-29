# Make one check repeatable

Choose one behavior that matters to this project. A fresh agent should be able to exercise it without this conversation.

## Find the gap

Check every original requirement against observed behavior, including a counterexample. State any unverified scope.

Read the request and its accepted amendments. A draft plan may be outdated. If the source is missing, name the gap and limit your claims to the behavior you observed. Read the nearest test and its assertions. Identify what it exercises, what it replaces with doubles and what it leaves unchecked. A test can pass while asserting the wrong behavior.

- If an existing check is sufficient, run it and point to it. Do not copy its steps into a new skill.
- If the outcome is unclear, surface the conflicting evidence. Ask only if the answer changes the check.
- If a local check would require unavailable data, external writes or additional access, report the missing prerequisite. Never substitute production data.

## Try it locally

Use an isolated fixture and the project's existing tools. Exercise a public interface such as a browser, HTTP endpoint or CLI. Observe the result and a nearby case that should behave differently. Name exactly what you exercised.

Check the invariant. For a filtered export, assert that a selected row appears and an unselected row stays out. An unrelated heading or blank line should not break that check. Compare the entire output only when its exact format is part of the contract. Make a failed check unmistakable. A script should exit nonzero and name the discrepancy.

If a repeatable check needs non-obvious setup, several steps or a project-specific decision, keep the smallest useful recipe. Prefer an existing test, runbook or project skill. Otherwise create `verify-<capability>/SKILL.md` under the configured `paths.skills`. Keep it separate from Atlas-managed files. Never overwrite an unrelated skill.

- Give the skill a matching `name` and a `description` that identifies the behavior and when to check it.
- Include the prerequisites, how to start and detect readiness, the action, the observable result and control, and how to clean up only resources created for the check.
- Link the authoritative test or contract. If a local script drives the check, link it directly, for example `[Run the check](check.mjs)`. Doctor checks relative Markdown links, not paths inside commands. Keep run logs, absolute local paths, private data and session history out of the recipe.
- Replay the written steps on fresh state. Distinguish steps you exercised from prerequisites supplied to you. Do not mark an unrun or incomplete check as verified. Link a proven recipe from the relevant task in `AGENTS.md` outside managed blocks. If nothing useful can be replayed, leave the gap in the handoff.

## Refresh without hiding a regression

Check whether the intended behavior changed before editing a recipe. A moved test calls for a corrected link and a rerun. Missing prerequisites mean the check is blocked. A result that contradicts an unchanged contract is a product failure. Preserve that expectation and report what happened. When a change is intentional, update only the affected case and keep the other cases intact.

When a regression test takes over, replace the duplicate assertions in the recipe with the test command. Keep only the setup or behavior the test cannot cover. Report the exact action, observed result, control and untested scope. A check through an API does not establish that the browser flow works.
