import {
  createSafeActionClient,
  DEFAULT_SERVER_ERROR_MESSAGE,
  type FlattenedValidationErrors,
  flattenValidationErrors,
} from "next-safe-action"
import { z } from "zod"

// Only an intentional ActionError may expose its message to the caller.
export class ActionError extends Error {
  override name = "ActionError"
}

export type ActionOutcome<Reason extends string, Values> = { ok: true } | { ok: false; reason: Reason; values: Values }

export const actionClient = createSafeActionClient({
  defaultValidationErrorsShape: "flattened",
  handleServerError(error) {
    if (error instanceof ActionError) {
      return error.message
    }

    console.error(error)
    return DEFAULT_SERVER_ERROR_MESSAGE
  },
})

function textFields(form: FormData): Record<string, string> {
  const fields: Record<string, string> = {}
  for (const [name, value] of form) {
    if (typeof value === "string") {
      fields[name] = value
    }
  }
  return fields
}

export function formInput<Schema extends z.ZodType>(schema: Schema) {
  return z.preprocess((input) => (input instanceof FormData ? Object.fromEntries(input) : input), schema)
}

// Forms reset after submission. Callers must filter sensitive text before returning these values.
export async function formErrors<Errors extends { _errors?: string[] }>(
  errors: Errors,
  { clientInput }: { clientInput: unknown }
): Promise<FlattenedValidationErrors<Errors> & { values: Record<string, string> }> {
  return {
    ...flattenValidationErrors(errors),
    values: clientInput instanceof FormData ? textFields(clientInput) : {},
  }
}
