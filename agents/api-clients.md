# API clients

Group operations by the capability they serve. Billing and inventory can use the same HTTP client while evolving independently.

- **Transport.** Share the base URL, authentication, cancellation and common failure handling per service. Keep private credentials in server-only code.
- **Operations.** A named operation owns the path, method, payload, response validation and conversion to application values. Keep it private to the feature until other features need the same decision. Group related operations in a file and split it when the policies change independently.
- **Callers.** Expose only what the caller needs. A summary card and a monthly report can both read through `getUsage(month)` in `lib/api/billing.ts`. A dialog owns the draft and feedback. Its save action calls `setSpendingLimit(amount)`. The billing code decides which results need refreshing.

When a service publishes a schema, generate types from it and check for drift in CI. Validate untrusted responses at the boundary. When that code runs in the browser, use [`zod/mini`](https://zod.dev/packages/mini) to ship less JavaScript. Preserve distinctions such as an unknown price versus zero. Give callers typed outcomes for expected failures. Translate errors into safe messages and handle unfamiliar service values explicitly.

## Check the boundary

Imagine the service renames `monthly_spending_limit`. Only the billing integration and its contract tests should change. Editing the dialog copy should leave both untouched.
