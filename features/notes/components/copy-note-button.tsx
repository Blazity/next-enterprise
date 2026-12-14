"use client"

import { useCopy } from "@/lib/use-copy"

export function CopyNoteButton({ title }: { title: string }) {
  const { copy, status } = useCopy()

  return (
    <div className="flex max-w-24 flex-col items-end">
      <button
        type="button"
        onClick={() => copy(title)}
        disabled={status === "pending"}
        aria-label={`Copy "${title}"`}
        className="inline-flex min-h-11 min-w-11 items-center justify-center gap-1.5 rounded-lg px-2 text-sm font-medium text-neutral-700 hover:bg-neutral-100 disabled:opacity-60"
      >
        <svg
          aria-hidden="true"
          viewBox="0 0 20 20"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.5"
          className="hidden size-4 sm:block"
        >
          <rect x="7" y="7" width="10" height="10" rx="2" />
          <path d="M4.5 13A2 2 0 0 1 3 11V5a2 2 0 0 1 2-2h6a2 2 0 0 1 2 1.5" />
        </svg>
        {status === "copied" ? "Copied" : "Copy"}
      </button>

      <span role="status" className="sr-only">
        {status === "copied" ? "Note copied" : null}
      </span>
      {status === "failed" ? (
        <span role="alert" className="text-sm text-red-700">
          Select the text to copy it manually.
        </span>
      ) : null}
    </div>
  )
}
