# New project

Use this guide once, to turn a fresh copy of the starter into someone's own project.

Ask for the project's name, what it does, who will use it and its brand colours, if it has any. Wait for the answers before changing files.

- **History.** Replace a clone's `.git` with a new repository. Keep the history of a repository created from the GitHub template, and ask if you cannot tell which one this is. Leave remotes and pushing to the owner.
- **Identity.** Replace the README with one about the project. Update the name in `package.json`, the heading in `AGENTS.md`, the page metadata and the browser test that checks the title. Define the brand colours by role in [tailwind.css](../styles/tailwind.css). Without any, keep the current ones and tell the owner they are Blazity's.
- **Leftovers.** Remove the starter's home page, `lp-items.tsx` and its entry in `eslint.config.mjs`, the Blazity images, `graph.svg`, `.all-contributorsrc` and the `all-contributors-cli` package. Keep the other guides, the lint rules, the workflows and `LICENSE`.
- **First page.** Build a small home page as the first [feature](modules.md#start-a-feature). Use only facts the owner gave you. Leave out invented customers, numbers and quotes.

Look at the page at phone and desktop widths and run the checks in [AGENTS.md](../AGENTS.md#before-review). Then delete this guide and its row in `AGENTS.md`, and commit.

Tell the owner what changed, what you could not verify and which feature you would build next.
