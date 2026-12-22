# Components

Keep a component in a file named for it. Export in PascalCase and use kebab-case filenames. Keep tests and stories beside the component, for example `button.tsx`, `button.test.tsx` and `button.stories.tsx`.

## Markup and styles

- Use native controls for their intended actions. Give controls an accessible name and visible keyboard focus. Write copy about what the visitor can do next.
- Add each new page to [accessibility.spec.ts](../e2e/accessibility.spec.ts). Check dialogs and menus with axe while they are open. Axe cannot judge everything, so also use the page with only the keyboard.
- Use theme colours from `@theme` in [tailwind.css](../styles/tailwind.css). Define a new colour by its role there. Keep hex values out of classes.
- Combine class names with `import { cn } from "cn"` and `cn(...)`. Use a plain string for a fixed class list. Avoid template literals for class names.

## Component ownership

Keep default classes, class maps and variant builders private. Accept `className` for one-off overrides and merge it last. Put repeated choices such as size or intent behind typed props. If a link and a button share a design, give each its own native element and share the styles inside the module. [Button](../components/button.tsx) shows how to merge overrides after variants.

```tsx
import { cn } from "cn"
import type { ComponentPropsWithRef } from "react"

export function TableCell({ className, ...props }: ComponentPropsWithRef<"td">) {
  return <td className={cn("border-b px-3 py-2", className)} {...props} />
}
```

A caller writes `<TableCell className="text-right">{amount}</TableCell>`. The component owns the padding. Lint checks exported styles in shared and feature component modules and flags using imports from those modules as class names.

## Verification

Show distinct visual states in Storybook. Check that long labels fit at narrow widths and that the control works with a keyboard. Test interactions through their visible effect. For a [tooltip](../components/tooltip.test.tsx), verify that Escape dismisses it and focus stays on the trigger. A wrapper that only forwards props and classes rarely needs its own test.
