# Interactions

Keep state beside the controls that use it. Derive values during render. Model mutually exclusive states as a discriminated union and handle each case. Keep formatting and business rules in ordinary functions.

Extract a hook for one stateful responsibility. Return the state and actions the caller needs. If a hook just moves a screen's variables and setters elsewhere, leave them beside the controls.

## Effects and timing

Use effects to synchronize with a browser API or external widget. Clean up subscriptions when their inputs change or the component unmounts. Lint rejects fetches and Server Action calls in effects in `app/` and `features/`. Read through server queries or a client query hook. Trigger writes from the form or event that requested them.

- Use `useTransition` or `useOptimistic` for pending interactions and `useDeferredValue` for expensive rendering. Hide a transient visual message with CSS.
- Keep `setTimeout`, `setInterval`, `requestAnimationFrame` and `requestIdleCallback` out of `app/` and `features/`. For a real timing requirement, reuse a named hook from `lib/`. Use `useTimedFlag` for a state that reverts and `useDebouncedCallback` to wait for a pause in typing.
- Keep shared hooks in `lib/`. Use camelCase for the function and kebab-case for the file, such as `useCopy` in [use-copy.ts](../lib/use-copy.ts).
