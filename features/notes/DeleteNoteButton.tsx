"use client"

import { useStateAction } from "next-safe-action/hooks"

import { deleteNote } from "./actions"

export function DeleteNoteButton({ id, title }: { id: string; title: string }) {
  const { formAction, isPending, result } = useStateAction(deleteNote)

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
