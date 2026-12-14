import {
  createSafeActionClient,
  DEFAULT_SERVER_ERROR_MESSAGE,
  type FlattenedValidationErrors,
  flattenValidationErrors,
} from "next-safe-action"
import { z } from "zod"

/**
 * An error whose message is safe to show to the user. Throw it only when an action cannot go on and the
 * user should know why (for example "Sign in to continue"); any other error is logged and replaced by a
 * generic message. An outcome the caller is expected to handle, such as a duplicate or a full list, is not
 * an error: return it from the action as data.
 */
export class ActionError extends Error {
  override name = "ActionError"
}

/** A rejected mutation returns the fields the form can safely restore. */
export type ActionOutcome<Reason extends string, Values> = { ok: true } | { ok: false; reason: Reason; values: Values }

/**
 * The one action client. Every server action is built from it, so validation, error handling and the
 * result shape are the same everywhere. An action is a state action, submitted by a form:
 *
 *   export const createNote = actionClient
 *     .inputSchema(formInput(schema), { handleValidationErrorsShape: formErrors })
 *     .stateAction(async ({ parsedInput }) => ...)
 *
 *   const { formAction, isPending, result } = useStateAction(createNote)
 *   <form action={formAction}>
 *
 * The form needs no submit handler, and React replays a submit made before the page's scripts have loaded.
 * It does not work with JavaScript switched off. `useStateAction` also takes `onSuccess` and `onError`.
 *
 * `result.data` is what the action returned, `result.validationErrors` what `formErrors` built and
 * `result.serverError` a message to show.
 */
export const actionClient = createSafeActionClient({
  defaultValidationErrorsShape: "flattened",
  handleServerError(error) {
    if (error instanceof ActionError) return error.message
    console.error(error)
    return DEFAULT_SERVER_ERROR_MESSAGE
  },
})

function textFields(form: FormData): Record<string, string> {
  const fields: Record<string, string> = {}
  for (const [name, value] of form) {
    if (typeof value === "string") fields[name] = value
  }
  return fields
}

/** Wraps an action's input schema so it validates the fields of a submitted form, files included. */
export function formInput<Schema extends z.ZodType>(schema: Schema) {
  return z.preprocess((input) => (input instanceof FormData ? Object.fromEntries(input) : input), schema)
}

/**
 * The validation errors of a form action: `fieldErrors.<field>` lists the messages for a field,
 * `formErrors` those for the form as a whole, and `values` holds the submitted text (not files). A form
 * resets after every submit, so each field takes `defaultValue={result.validationErrors?.values.<field>}`
 * to keep what the user typed when the input was rejected. An action that turns valid input down for
 * another reason returns the values with that outcome, for the same purpose.
 */
export async function formErrors<Errors extends { _errors?: string[] }>(
  errors: Errors,
  { clientInput }: { clientInput: unknown }
): Promise<FlattenedValidationErrors<Errors> & { values: Record<string, string> }> {
  return {
    ...flattenValidationErrors(errors),
    values: clientInput instanceof FormData ? textFields(clientInput) : {},
  }
}
