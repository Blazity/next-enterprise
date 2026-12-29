# Customize Atlas

Use the verified CLI from setup. Read the workspace config and inspect existing project instructions before proposing changes.

## Reuse the project’s workflow

If Superpowers, an ADR system or another skill covers the same task, offer to replace only the overlapping part. Keep the existing workflow unless the user approves the switch. For example, Atlas can handle new plans while the project keeps its numbered decisions and links to the original ADR index.

Use `artifactRoot`, `paths` and `pathAliases` for new outputs. Keep disabled paths disabled. Edit existing records in place. Before any move, show the sources, destinations and affected links. Get explicit approval for that scope. Move approved files yourself. On a conflict, preserve both versions and stop. Update inbound links and verify the contents and references.

## Keep existing skills discoverable

First setup leaves a project’s existing skills link in place. Keep that surface out of `agentSurfaces` unless the team wants Atlas connected. Before switching, explain which skills would disappear, agree how to preserve access and confirm any moves. Never delete an existing collection. Verify discovery through each selected link.

To enable an optional managed skill, preserve the current `managedSkills` selection. When the setting is absent the defaults are `atlas-setup`, `atlas-review` and `atlas-compact`. Add `atlas-propose` only on request.

## Verify the change

Run `doctor`. For fixable drift, use the setup preview and clean-worktree checks before `doctor --fix`. Rerun `doctor` and verify each newly enabled skill exists under the configured `paths.skills` with matching references and version. Report missing files, unresolved conflicts or a pending repair as incomplete.
