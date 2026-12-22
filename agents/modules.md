# Modules

## Start a feature

Name the capability in kebab-case. Start with the component the page renders, in `features/<name>/components/<name>-section.tsx`. Write the smallest working version of the requested behaviour and test it. A static section can stop here.

For example, a page imports `InvoicesSection` from `@/features/invoices/components/invoices-section`. Give a second screen its own file, such as `invoice-details.tsx`. Add files inside `features/invoices/` as the work requires them.

| When the feature needs                | Where the decision belongs                                                                   |
| ------------------------------------- | -------------------------------------------------------------------------------------------- |
| Filters, rows or other independent UI | `components/`, beside the section. Keep [ready controls usable](loading.md) while rows load. |
| A server read                         | `queries.ts` decides who can read the result and [how fresh it must be](server-data.md).     |
| A service integration                 | Group [API operations](api-clients.md) by capability, such as `billing.ts`.                  |
| Its own persistent data               | `repository.ts` handles storage.                                                             |
| A form that changes data              | `actions.ts` validates and authorizes [Server Actions](forms.md).                            |
| Tagged caching                        | `tags.ts` defines the tags shared by queries and writes.                                     |
| Live updates shared across views      | Keep [browser query options](browser-data.md) beside the operations they call.               |

For a read-only invoice list backed by a billing service, the section renders the list, the query checks access and the billing operation translates the response. A write action and a local repository would have no job here.

## When several screens share a capability

Group by the decision a feature owns. Authentication can span several routes. Keep sign-in, session checks, return destinations and sign-out together in `features/auth/`. Compose `AuthSection` in the protected layout. A menu and an account screen can consume the same session through a hook in `features/auth/use-session.ts`. Keep the gate, request details and redirect helpers inside the feature. Leave a generic dialog or query provider in `components/` and pass in the policy it needs.

Group related shared modules by purpose as they accumulate. Put shared service operations under `lib/api/` by capability, timing hooks under `lib/timing/`, and shared route helpers under `lib/navigation/`. A single independent module can stay at the root. Keep tests beside the code they exercise.

## Import from another feature

Import the file that defines what you need, such as `@/features/auth/use-session`. Put it in a file named after what it does, so callers do not depend on an unrelated screen.

Keep access checks on the path to the data. Read through `queries.ts` and change through `actions.ts`, where permissions are checked. Outside its tests, only the feature's own queries and actions import `repository.ts`.

## Choose a boundary

Before refactoring, capture the behaviour in a test. Name two changes that should be independent. If both require editing the same code, identify which decision the caller could stop making.

- Keep business rules pure. Pass in values such as the current time. A supplier changing a response field should affect the translation of that field and leave the pricing calculation and its tests intact.
- Extract a component when it owns an interaction, loading state or other independent decision. A long table can still be one coherent view. A short dialog that also decides which records to refresh has two jobs.
- Share code when its consumers must agree on a decision. Two fields with identical length limits can stay separate if different policies set those limits.

Imagine removing the module. If every caller would have to relearn the same rules, keep it. If only a forwarding call disappears, inline it.

Keep data modules at the feature root. Use kebab-case filenames. Import the defining module directly, including in tests and stories. Avoid barrels, re-exports and cycles. Promote only reusable UI and logic that can work without importing a feature.
