---
name: atlas-compact
description: Use when AI context needs cleanup — atlas doctor context-size advisories, an oversized AGENTS.md or CLAUDE.md, bloated memory or vocabulary files, or durable docs that need compaction, relocation, or dedup
metadata:
  atlas-cli-version: "0.7.0"
---

# Compact AI Context

## CLI version

Match `@blazity-atlas/core@0.7.0` exactly, including prerelease suffixes. Check local `atlas --version` (Atlas Core: `node bin/atlas.js --version`). Reuse that executable.

Mismatch? Stop before writes. Show both versions. Offer to upgrade the CLI or downgrade this skill to match. Reverse for a newer CLI. Offer the pinned CLI if missing. Explain unavailable options. Wait for approval.

Keep local edits and all companion files together. Never relabel a pin, force repair or allow CLI document moves, even after downgrade. Reload the selected skill and recheck the version.

## Overview

Use this skill when `atlas doctor` reports context-size advisories or AI-facing context files grow oversized. The published CLI owns deterministic measurement — which files count, their sizes, thresholds, and statuses. This skill owns semantic judgment — what to cut, move, merge, or keep. Never reimplement measurement, guess sizes, or invent thresholds.

This skill edits content only. Structure repair — directories, config, symlinks, managed files — stays with `doctor --fix`.

Run the phases below in order.

## Phase 1 — Deterministic Measurement

From the repository root, run:

```bash
atlas doctor
```

Follow the result before compacting anything:

- Manual findings (exit 2): summarize the conflicts and stop.
- Fixable drift (exit 1): preview with `atlas init --dry-run`. Stop if it fails, shows a move or the worktree is dirty. Offer `atlas doctor --fix` within the approved scope, then rerun `atlas doctor`.
- No context-size advisory and no user-named target: report that the AI context is within thresholds and stop.

Capture the authoritative per-file worklist:

```bash
atlas doctor --handoff context-size
```

Treat its entry lines as the worklist; do not re-measure by hand.

## Phase 2 — Read and Classify

Resolve every path through the workspace config — never hardcode `.ai/`: read `.ai/config.json`, or when absent, follow the `.atlas` repo-root pointer to `<root>/config.json`.

Read each flagged file and bucket its content:

- Commands, invariants, and safety rules → stay in root instructions.
- Durable product, architecture, stack, and lesson detail → configured memory files.
- Decisions and rationale → configured decisions/ADR paths.
- Canonical terms → the configured language file.
- Duplicated content → keep one canonical location and reference it from the rest.
- Stale content contradicted by the repository (with evidence) → delete.

Managed skills are report-only. Never hand-edit them during compaction. Normal repair preserves local edits. An explicit `--reset-skills` can overwrite them. Report oversized managed files as package-maintenance work.

## Phase 3 — Propose

Present a per-file plan before touching anything: exact moves (source section → destination path), merges, deletions with reasons, and expected size deltas. Never rewrite silently; get explicit approval, whole-plan or per-file.

Everything relocated or rewritten follows the durable-documentation rules: record needs, decisions, and reasons — never individuals or internal process. Keep personal names, private schedules, internal-only references, and absolute local paths out of workspace artifacts.

## Phase 4 — Apply

Apply approved edits only. Preserve the AGENTS.md managed block, user rules, commands, and safety boundaries. Do not create new documentation roots and do not touch config or structure — that is the CLI's job.

## Phase 5 — Re-verify

1. Rerun `atlas doctor` and inspect the result.
2. Show before/after context-size lines. The exit code must be unchanged or better.
3. Advisories never affect exit codes; do not chase zero warnings at the cost of deleting real guidance. If a file still warns after one bounded iteration, record the residual as accepted with a reason.
4. Suggest a commit of the compaction result.

## Boundaries

- For missing context, use `atlas-setup` if installed. Otherwise report what is missing.
- Reviews, gates, and verdicts on AI tools and changes → the `atlas-review` skill, when the workspace enables it.
- Workspace structure, managed skills, and config → the Atlas CLI (`init`, `doctor --fix`).
