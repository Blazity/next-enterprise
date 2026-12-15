# Forms and Server Actions

## Validate the change

Use `"use server"` only in `features/<name>/actions.ts`. Build actions with the helpers in [safe-action.ts](../lib/safe-action.ts). For example, connect the feature's Zod `schema` and authorized `save` function like this.

```ts
export const saveInvoice = actionClient
  .inputSchema(formInput(schema), { handleValidationErrorsShape: formErrors })
  .stateAction(save)
```

Check authorization on the server. After a successful write, call `updateTag` for the affected [cache tags](server-data.md#choose-a-cache-lifetime).

- Return an `ActionOutcome<Reason, Values>` for an expected result, such as `{ ok: true }` or `{ ok: false, reason: "duplicate", values: { title } }`.
- Throw `ActionError` only if the action cannot continue and its message is safe to show. The server logs other errors and returns a generic message.

## Preserve the draft

Use `const { formAction, isPending, result } = useStateAction(saveInvoice)` from `next-safe-action/hooks` with `<form action={formAction}>`. Avoid intercepting submission with `preventDefault`. React replays submissions made before scripts load. JavaScript is still required. Use `onSuccess` or `onError` on the hook for follow-up work.

Lock or snapshot the draft during submission. A slow reply must never overwrite newer edits. The form resets after submission, including a rejected save.

- Show `result.validationErrors?.fieldErrors.title` under the title field and associate it with the input. Restore `defaultValue` from `result.validationErrors?.values.title` or the rejected outcome's values in `result.data`. Show `result.serverError` as a form error.
- Return only safe fields. The default `formErrors` echoes all submitted text. For sensitive inputs, filter those values on the server before returning validation errors.
- Test invalid input, a valid but refused change and a successful retry.
