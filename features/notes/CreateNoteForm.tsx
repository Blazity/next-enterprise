"use client"

import { useStateAction } from "next-safe-action/hooks"

import { createNote } from "./actions"

export function CreateNoteForm() {
  const { formAction, isPending, result } = useStateAction(createNote)
  const titleErrors = result.validationErrors?.fieldErrors.title
  // The form resets after every submit; a title that was not saved is put back so it is not lost.
  const unsaved = result.validationErrors?.values ?? (result.data?.status === "full" ? result.data.values : undefined)

  return (
    // The server validates, so the browser's own checks are off and every message has one source.
    <form action={formAction} noValidate className="flex flex-col gap-2">
      <label htmlFor="note-title" className="font-medium">
        Title
      </label>
      <div className="flex gap-2">
        <input
          id="note-title"
          name="title"
          defaultValue={unsaved?.title}
          // Read-only while saving, so that reset cannot erase text typed in the meantime. readOnly (unlike
          // disabled) keeps focus in the field after submitting with Enter.
          readOnly={isPending}
          aria-invalid={titleErrors ? true : undefined}
          aria-describedby={titleErrors ? "note-title-error" : undefined}
          className="flex-1 border border-neutral-300 bg-white px-3 py-2"
        />
        <button type="submit" disabled={isPending} className="bg-neutral-900 px-4 py-2 text-white disabled:opacity-50">
          Add note
        </button>
      </div>
      {titleErrors ? (
        <p id="note-title-error" role="alert" className="text-sm text-red-600">
          {titleErrors.join(" ")}
        </p>
      ) : null}
      {result.data?.status === "full" ? (
        <p role="alert" className="text-sm text-red-600">
          The list is full. Delete a note to add another.
        </p>
      ) : null}
      {result.serverError ? (
        <p role="alert" className="text-sm text-red-600">
          {result.serverError}
        </p>
      ) : null}
    </form>
  )
}
