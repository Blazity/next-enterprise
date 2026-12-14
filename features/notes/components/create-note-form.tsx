"use client"

import { useStateAction } from "next-safe-action/hooks"
import { createNote } from "@/features/notes/actions"

export function CreateNoteForm() {
  const { formAction, isPending, result } = useStateAction(createNote)
  const titleErrors = result.validationErrors?.fieldErrors.title
  const rejection = result.data?.ok === false ? result.data : undefined
  // React resets the form after submission, including when a valid title didn't fit on the list.
  const unsaved = result.validationErrors?.values ?? rejection?.values

  const message =
    titleErrors?.join(" ") ??
    result.serverError ??
    (rejection?.reason === "full" ? "The list is full. Delete a note to add another." : null)
  const showError = !isPending && !!message

  return (
    <form action={formAction} noValidate aria-busy={isPending}>
      <div className="flex items-center gap-2 rounded-2xl border border-neutral-300 bg-white p-2 shadow-xs focus-within:border-neutral-700 focus-within:ring-2 focus-within:ring-neutral-200">
        <label htmlFor="note-title" className="sr-only">
          Title
        </label>
        <input
          id="note-title"
          name="title"
          placeholder="Write a note…"
          autoComplete="off"
          defaultValue={unsaved?.title}
          readOnly={isPending}
          aria-invalid={showError && !!titleErrors}
          aria-describedby={showError ? "note-title-error" : undefined}
          className="min-w-0 flex-1 px-2 py-2 outline-none placeholder:text-neutral-700 sm:px-3"
        />
        <button
          type="submit"
          disabled={isPending}
          className="flex min-h-11 items-center justify-center gap-1.5 rounded-xl bg-neutral-900 px-4 text-sm font-medium text-white hover:bg-neutral-800 disabled:opacity-70 sm:px-5"
        >
          <svg
            aria-hidden="true"
            viewBox="0 0 16 16"
            className="stroke-cta size-4"
            strokeWidth="2"
            strokeLinecap="round"
          >
            <path d="M8 2v12M2 8h12" />
          </svg>
          {isPending ? "Adding…" : "Add note"}
        </button>
      </div>

      {showError ? (
        <p id="note-title-error" role="alert" className="mt-2 text-sm text-red-700">
          {message}
        </p>
      ) : null}
    </form>
  )
}
