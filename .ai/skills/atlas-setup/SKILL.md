---
name: atlas-setup
description: Set up or refresh Atlas project context, record a decision, or teach a fresh agent how to verify a local workflow.
metadata:
  atlas-cli-version: "0.7.0"
---

# Set up Atlas

## CLI version

Match `@blazity-atlas/core@0.7.0` exactly, including prerelease suffixes. Check local `atlas --version` (Atlas Core: `node bin/atlas.js --version`). Reuse that executable.

Mismatch? Stop before writes. Show both versions. Offer to upgrade the CLI or downgrade this skill to match. Reverse for a newer CLI. Offer the pinned CLI if missing. Explain unavailable options. Wait for approval.

Keep local edits and all companion files together. Never relabel a pin, force repair or allow CLI document moves, even after downgrade. Reload the selected skill and recheck the version.

## Set up or refresh

For a focused refresh, start with the decision or check that changed. Update its existing source and leave unrelated setup alone. Ask only when a missing answer would change the work.

### Check the workspace

Run `doctor` from the Git root. Read `.ai/config.json` or follow the `.atlas` pointer. Respect `artifactRoot`, `paths`, `pathAliases` and disabled paths. An advisory alone does not block setup.

- For a new workspace, choose the template before `init`. Use `--template minimal` when the project already handles planning and review. For an existing workspace, keep its configuration.
- Before `init` or `doctor --fix`, run `init --dry-run` with the same CLI, root and template. If the preview fails, includes `Would move` or the worktree is dirty, stop before writing. Never force a repair.
- Resolve manual conflicts first. Apply only authorized repairs, rerun `doctor` and reload any changed skill. Reconcile unknown or mismatched skill versions before using them.

Read [customization.md](customization.md) only for changes to layout, skill discovery or overlapping workflows such as Superpowers or an existing ADR system. Preserve existing skills and links. Move documents only with explicit approval.

### Learn one workflow

Follow one real task from its entry point to the owning code and nearest test. Reuse project instructions, guides and previous answers. Consult history only to explain an unclear constraint.

Link existing sources from the memory index. Record only what a future contributor could miss, with a reason and a reference. Update decisions in place, preserve unrelated cases and keep proposals separate. Add vocabulary only when terms matter. Omit secrets, personal details, private discussions and task history.

### Verify and hand over

For initial setup or a changed check, read [verification.md](verification.md). Try the existing test first. Add a project skill only for non-obvious steps a test cannot cover. Report observed results, blockers and unverified behavior.

Run `doctor` again. Leave setup pending while repairable or manual issues remain. Once onboarding is complete, set `setupState` to `"configured"` in the discovered config. This records onboarding only.
