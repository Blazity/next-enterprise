"use client"

import { cn } from "cn"
import { useState } from "react"

const CHECKS = [
  {
    label: "Lint",
    command: "pnpm lint",
    title: "Use the Image wrapper.",
    before: '<img src={logo} alt="" />',
    after: '<Image src={logo} alt="" />',
    explanation: "ESLint flags raw image tags so Next.js can optimize images by default.",
    code: true,
  },
  {
    label: "Types",
    command: "pnpm typecheck",
    title: "Handle missing data.",
    before: "user.name",
    after: 'user?.name ?? "Guest"',
    explanation: "Strict TypeScript flags a direct read when the user might be signed out.",
    code: true,
  },
  {
    label: "Browser tests",
    command: "pnpm e2e:headless",
    title: "Keep form data on error.",
    before: "Field cleared on error",
    after: "Draft kept for editing",
    explanation: "Playwright checks the same form behavior in Chromium, Firefox and WebKit.",
    code: false,
  },
] as const

/** What a failing check looks like and the change that makes it pass. */
export function CheckExamples() {
  const [selected, setSelected] = useState<(typeof CHECKS)[number]>(CHECKS[0])

  return (
    <div className="overflow-hidden rounded-2xl border border-white/15 bg-neutral-950 shadow-2xl shadow-black/50">
      <div className="flex flex-wrap items-center gap-x-4 gap-y-2 border-b border-white/10 px-4 py-3 sm:px-5">
        <p className="text-sm text-neutral-400">See what a check stops</p>
        <div role="group" aria-label="Check examples" className="flex gap-1.5 sm:ml-auto">
          {CHECKS.map((check) => (
            <button
              type="button"
              key={check.label}
              aria-pressed={check === selected}
              onClick={() => setSelected(check)}
              className="focus-visible:outline-accent aria-pressed:bg-cta min-h-9 cursor-pointer rounded-full border border-white/10 px-3.5 text-sm font-medium tracking-tight text-neutral-300 transition-colors hover:border-white/30 hover:text-white focus-visible:outline-2 aria-pressed:border-transparent aria-pressed:text-neutral-950"
            >
              {check.label}
            </button>
          ))}
        </div>
      </div>
      <figure aria-live="polite" aria-atomic="true" className="grid gap-5 p-5 sm:grid-cols-[2fr_3fr] sm:gap-8 sm:p-6">
        <div>
          <code className="text-[0.8125rem] text-neutral-100">
            <span aria-hidden="true" className="text-accent select-none">
              ${" "}
            </span>
            {selected.command}
          </code>
          <figcaption className="font-heading mt-3 text-xl font-medium tracking-tight">{selected.title}</figcaption>
          <p className="mt-2 text-sm leading-relaxed text-neutral-400">{selected.explanation}</p>
        </div>
        <div className={cn("space-y-1 self-center text-sm", selected.code && "font-mono text-[0.8125rem]")}>
          <p className="flex min-h-11 items-center gap-3 rounded-lg bg-red-400/10 px-3.5 py-2 text-red-200">
            <span aria-hidden="true">−</span>
            <span className="sr-only">Before</span>
            <span className="min-w-0 wrap-anywhere">{selected.before}</span>
          </p>
          <p className="bg-cta/10 text-cta flex min-h-11 items-center gap-3 rounded-lg px-3.5 py-2">
            <span aria-hidden="true">+</span>
            <span className="sr-only">After</span>
            <span className="min-w-0 wrap-anywhere">{selected.after}</span>
          </p>
        </div>
      </figure>
    </div>
  )
}
