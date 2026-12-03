"use client"

import { useAction } from "next-safe-action/hooks"

import { deleteNote } from "./actions"

export function DeleteNoteButton({ id, title }: { id: string; title: string }) {
  const { execute, isPending, result } = useAction(deleteNote)

  return (
    <div className="flex items-center gap-3">
      {result.serverError ? (
        <span role="alert" className="text-sm text-red-600">
          {result.serverError}
        </span>
      ) : null}
      <button
        type="button"
        onClick={() => execute({ id })}
        disabled={isPending}
        aria-label={`Delete "${title}"`}
        className="text-sm text-red-600 underline disabled:opacity-50"
      >
        Delete
      </button>
    </div>
  )
}
