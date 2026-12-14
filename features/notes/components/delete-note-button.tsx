"use client"

import { useStateAction } from "next-safe-action/hooks"
import { deleteNote } from "@/features/notes/actions"
import type { Note } from "@/features/notes/repository"

export function DeleteNoteButton({ id, title }: Pick<Note, "id" | "title">) {
  const { formAction, isPending, result } = useStateAction(deleteNote)

  return (
    <form action={formAction} className="flex max-w-24 flex-col items-end">
      <input type="hidden" name="id" value={id} />
      <button
        type="submit"
        disabled={isPending}
        aria-label={`Delete "${title}"`}
        className="inline-flex min-h-11 min-w-11 items-center justify-center rounded-lg px-2 text-sm font-medium text-neutral-700 hover:bg-red-50 hover:text-red-700 disabled:opacity-60"
      >
        {isPending ? "Deleting…" : "Delete"}
      </button>

      {result.serverError || result.validationErrors ? (
        <span role="alert" className="text-sm text-red-700">
          {result.serverError ?? "Invalid note."}
        </span>
      ) : null}
    </form>
  )
}
