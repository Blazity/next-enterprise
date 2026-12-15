# Components

Keep a component in a file named for it. Export in PascalCase and use kebab-case filenames. Keep tests and stories beside the component, for example `button.tsx`, `button.test.tsx` and `button.stories.tsx`.

## Markup and styles

- Use native controls for their intended actions. Give controls an accessible name and visible keyboard focus. Write copy about what the visitor can do next.
- Use theme colours from `@theme` in [tailwind.css](../styles/tailwind.css). Define a new colour by its role there. Keep hex values out of classes.
- Combine class names with `import { cn } from "cn"` and `cn(...)`. Use a plain string for a fixed class list. Avoid template literals for class names.

Show distinct visual states in Storybook. Check that long labels fit at narrow widths and that the control works with a keyboard. Test interactions through their visible effect.
