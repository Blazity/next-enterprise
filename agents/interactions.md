# Interactions

Keep state beside the controls that use it. Derive values during render. Model mutually exclusive states as a discriminated union and handle each case. Keep formatting and business rules in ordinary functions.

Extract a hook for one stateful responsibility. Return the state and actions the caller needs. If a hook just moves a screen's variables and setters elsewhere, leave them beside the controls.

## URL state

Put shareable selections in the URL and keep temporary drafts local. Define one parser and default per parameter in the feature, for example `features/invoices/search-params.ts`. Check repeated keys, invalid values and out-of-range pages.

- For server reads, accept the generated `PageProps<"/invoices">` in the page. Forward `<InvoicesSection {...props} />` when the section takes the same type. If it only takes the search parameters, type that prop with `PageProps<"/invoices">["searchParams"]`. Await the promise in the server component that needs it, inside a [Suspense boundary](loading.md) or behind a route’s `loading.tsx`. Pass parsed values to the results.
- For controls that edit query parameters, add [nuqs](https://nuqs.dev/docs/adapters). Mount `NuqsAdapter` from `nuqs/adapters/next/app` in the nearest shared layout. Share parsers from `nuqs/server` between [`createLoader`](https://nuqs.dev/docs/server-side) on the server and `useQueryStates` in the controls. Let the adapter handle URL updates.
- Use shallow updates for browser-only views. Use [`shallow: false`](https://nuqs.dev/docs/options#shallow) when a change must rerun the server read. Debounce typing at the URL update so the input remains responsive. Reset pagination in the same update as a filter change and omit defaults from the URL.

Replace the current history entry for edits such as individual keystrokes. Push a new entry for visits users expect to retrace. When a tab selects server data, render it as a `Link` so the URL and the result change together. When it only switches a browser view and every visit needs its own entry, call `history.pushState` with a serialized URL. It does not rerun the server read. Test two quick changes followed by Back and Forward, and check that the result matches the URL. Test a direct link and reload too.

## Effects and timing

Use effects to synchronize with a browser API or external widget. Clean up subscriptions when their inputs change or the component unmounts. Lint rejects fetches and Server Action calls in effects in `app/` and `features/`. Read through server queries or a client query hook. Trigger writes from the form or event that requested them.

- Use `useTransition` or `useOptimistic` for pending interactions and `useDeferredValue` for expensive rendering. Hide a transient visual message with CSS.
- Keep `setTimeout`, `setInterval`, `requestAnimationFrame` and `requestIdleCallback` out of `app/` and `features/`. For a real timing requirement, reuse a named hook from `lib/timing/`. Use [`useTimedFlag`](../lib/timing/use-timed-flag.ts) for a state that reverts and [`useDebouncedCallback`](../lib/timing/use-debounced-callback.ts) to wait for a pause in typing.
- Group shared hooks by purpose under `lib/`. Use camelCase for the function and kebab-case for the file, such as `useCopy` in [use-copy.ts](../lib/use-copy.ts).
