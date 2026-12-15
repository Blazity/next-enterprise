"use client"

import { useCopy } from "@/lib/use-copy"

export function CopyCommand({ label, command }: { label: string; command: string }) {
  const { copy, status } = useCopy()

  return (
    <div className="py-4 pr-4 pl-5 sm:pl-6">
      <div className="flex items-center justify-between gap-4">
        <p className="text-xs text-neutral-500">{label}</p>
        <button
          type="button"
          onClick={() => void copy(command)}
          aria-label={`Copy the command ${command}`}
          className="focus-visible:outline-accent inline-flex min-h-8 shrink-0 cursor-pointer items-center gap-2 rounded-md border border-white/10 px-2.5 text-xs font-medium text-neutral-300 transition-colors hover:border-white/30 hover:text-white focus-visible:outline-2"
        >
          <svg
            aria-hidden="true"
            viewBox="0 0 16 16"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.4"
            strokeLinejoin="round"
            className="size-3.5"
          >
            <rect x="5.5" y="5.5" width="8" height="8" rx="1.5" />
            <path d="M10.5 3.5v-.5a1 1 0 0 0-1-1H3a1 1 0 0 0-1 1v6.5a1 1 0 0 0 1 1h.5" />
          </svg>
          <span aria-live="polite">{status === "copied" ? "Copied" : status === "failed" ? "Not copied" : "Copy"}</span>
        </button>
      </div>
      <code className="mt-1.5 block pr-2 text-xs leading-relaxed wrap-anywhere text-neutral-100 sm:text-[0.8125rem]">
        <span aria-hidden="true" className="text-accent select-none">
          ${" "}
        </span>
        {command}
      </code>
    </div>
  )
}
