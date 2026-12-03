"use client"

import { useAction } from "next-safe-action/hooks"
import { useRef } from "react"

import { createNote } from "./actions"

export function CreateNoteForm() {
  const formRef = useRef<HTMLFormElement>(null)
  const { execute, isPending, result } = useAction(createNote, {
    onSuccess: () => formRef.current?.reset(),
  })
  const titleErrors = result.validationErrors?.fieldErrors.title

  return (
    <form
      ref={formRef}
      className="flex flex-col gap-2"
      onSubmit={(event) => {
        event.preventDefault()
        execute({ title: String(new FormData(event.currentTarget).get("title") ?? "") })
      }}
    >
      <label htmlFor="note-title" className="font-medium">
        Title
      </label>
      <div className="flex gap-2">
        <input
          id="note-title"
          name="title"
          // Read-only while saving, so the reset on success cannot erase text typed in the meantime. readOnly
          // (unlike disabled) keeps focus in the field after submitting with Enter.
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
      {result.serverError ? (
        <p role="alert" className="text-sm text-red-600">
          {result.serverError}
        </p>
      ) : null}
    </form>
  )
}
