import { createSafeActionClient, DEFAULT_SERVER_ERROR_MESSAGE } from "next-safe-action"

/**
 * An error whose message is safe to show to the user. Throw it from an action for an expected failure
 * ("This note no longer exists"); any other error is logged and replaced by a generic message.
 */
export class ActionError extends Error {
  override name = "ActionError"
}

/**
 * The one action client. Every server action is built from it, so validation, error handling and the
 * result shape are the same everywhere:
 *
 *   export const createNote = actionClient.inputSchema(schema).action(async ({ parsedInput }) => ...)
 *
 * Validation errors come back flattened: `result.validationErrors.fieldErrors.<field>` is a list of
 * messages for that field, `formErrors` the messages for the input as a whole.
 */
export const actionClient = createSafeActionClient({
  defaultValidationErrorsShape: "flattened",
  handleServerError(error) {
    if (error instanceof ActionError) return error.message
    console.error(error)
    return DEFAULT_SERVER_ERROR_MESSAGE
  },
})
