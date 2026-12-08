"use client"

import { useActionState } from "react"

import { deleteNote } from "./actions"

export function DeleteNoteButton({ id, title }: { id: string; title: string }) {
  const [result, formAction, isPending] = useActionState(deleteNote, {})

  return (
    <form action={formAction} className="flex items-center gap-3">
      <input type="hidden" name="id" value={id} />
      {result.serverError ? (
        <span role="alert" className="text-sm text-red-600">
          {result.serverError}
        </span>
      ) : null}
      <button
        type="submit"
        disabled={isPending}
        aria-label={`Delete "${title}"`}
        className="text-sm text-red-600 underline disabled:opacity-50"
      >
        Delete
      </button>
    </form>
  )
}
