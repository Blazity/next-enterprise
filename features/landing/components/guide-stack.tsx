"use client"

import { cn } from "cn"
import { useState } from "react"
import { Arrow } from "@/features/landing/components/primitives"
import { REPOSITORY_URL } from "@/features/landing/links"

// The rows of the table in AGENTS.md, with the opening lines of each guide. Backticks mark code.
const GUIDES = [
  {
    file: "application-design",
    name: "Application design",
    title: "Application design",
    change: "Application type or where work runs",
    opening:
      "Start with a task a person needs to complete. Trace one read and one change. Who may see the result? Who can change it? How long can it be stale? What must stay usable while the result is pending?",
  },
  {
    file: "modules",
    name: "Modules",
    title: "Modules",
    change: "New features, module boundaries or shared code",
    opening:
      "Name the capability in kebab-case. Start with the public component in `features/<name>/components/<name>-section.tsx`. Write the smallest working version of the requested behaviour and test it.",
  },
  {
    file: "api-clients",
    name: "API clients",
    title: "API clients",
    change: "Service calls, payloads or API errors",
    opening:
      "Group operations by the capability they serve. Billing and inventory can use the same HTTP client while evolving independently.",
  },
  {
    file: "server-data",
    name: "Server data",
    title: "Server data",
    change: "Storage, server reads or cache tags",
    opening:
      'Keep server reads in the feature\'s `queries.ts`. Mark the module with `import "server-only"`. Check permissions before returning private data. Keep results within their authorized scope.',
  },
  {
    file: "forms",
    name: "Forms",
    title: "Forms and Server Actions",
    change: "Form submission, validation or Server Actions",
    opening:
      'Use `"use server"` only in `features/<name>/actions.ts`. Build actions with the helpers in `safe-action.ts`.',
  },
  {
    file: "browser-data",
    name: "Browser data",
    title: "Browser data",
    change: "Shared client queries, polling or invalidation",
    opening:
      "Use TanStack Query when the browser must own a shared copy of changing server data. Typical cases include a service that authenticates browser requests directly and several views following the same job.",
  },
  {
    file: "loading",
    name: "Loading states",
    title: "Loading states",
    change: "Suspense, skeletons or refresh feedback",
    opening:
      "Place Suspense around the smallest part worth revealing independently. For a list, leave the heading, filters and form usable while rows load. Fast or prerendered content should appear immediately.",
  },
  {
    file: "interactions",
    name: "Interactions",
    title: "Interactions",
    change: "State, hooks, effects or timers",
    opening:
      "Keep state beside the controls that use it. Derive values during render. Model mutually exclusive states as a discriminated union and handle each case. Keep formatting and business rules in ordinary functions.",
  },
  {
    file: "components",
    name: "Components",
    title: "Components",
    change: "Component markup, styling or stories",
    opening:
      "Keep a component in a file named for it. Export in PascalCase and use kebab-case filenames. Keep tests and stories beside the component, for example `button.tsx`, `button.test.tsx` and `button.stories.tsx`.",
  },
  {
    file: "images",
    name: "Images",
    title: "Images",
    change: "Images, sizing or preloading",
    opening:
      'Render photos with Image from `@/components/image`, including photos behind text. It accepts `next/image` props except `unoptimized`. Write alt text for the image\'s purpose or use `alt=""` for decoration.',
  },
  {
    file: "tooling",
    name: "Tooling",
    title: "Tooling",
    change: "Environment, dependencies, lint or dev tools",
    opening:
      "Declare and validate variables in `env.mjs`. Map each in `runtimeEnv` and read it through `env`. Keep `process.env` access inside the configuration.",
  },
] as const

type Guide = (typeof GUIDES)[number]

const TASKS = [
  ["Add a loading state", "loading"],
  ["Validate a form", "forms"],
  ["Create a feature", "modules"],
] as const

// A plate is 28 px tall and the lid of the top plate adds 34 px, in the units of the slab drawing below.
const PLATE = 28
const LID = 34
const HEIGHT = LID + GUIDES.length * PLATE

/** One guide as a slab: a wall on the left, a lid on top and the face that carries its name. */
function Slab({ selected }: { selected: boolean }) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 300 62"
      preserveAspectRatio="none"
      strokeLinejoin="round"
      className={cn(
        "pointer-events-none absolute right-0 bottom-0 -z-10 h-[62px] w-[128%] overflow-visible transition-colors",
        selected ? "stroke-accent-100" : "stroke-accent/35 group-hover:stroke-accent/80"
      )}
    >
      <path d="M66 59 5 27Q1 25 1 21V5L66 36Z" className="fill-neutral-950" />
      <path
        d="M66 59 5 27Q1 25 1 21V5L66 36Z"
        fill={selected ? undefined : "url(#guide-wall)"}
        className={cn(selected && "fill-accent/70")}
      />
      <path d="M2 7Q-2 2 7 2H224Q231 2 238 6L297 36H66Z" className={selected ? "fill-accent/45" : "fill-neutral-800"} />
      <rect x="65.6" y="35" width="233.6" height="25" rx="6" fill={selected ? "url(#guide-hot)" : "url(#guide-face)"} />
    </svg>
  )
}

function Opening({ text }: { text: string }) {
  return (
    <p className="mt-4 text-[0.9375rem] leading-relaxed text-neutral-300">
      {text.split("`").map((part, index) =>
        index % 2 ? (
          // The parts of a fixed sentence never reorder.
          <code key={index} className="text-[0.8125rem] wrap-anywhere text-white">
            {part}
          </code>
        ) : (
          part
        )
      )}
    </p>
  )
}

export function GuideStack() {
  const [selected, setSelected] = useState<Guide>(GUIDES[6])
  const position = GUIDES.indexOf(selected)
  const start = LID + position * PLATE + PLATE / 2

  return (
    <div>
      <div role="group" aria-label="Example tasks" className="flex flex-wrap justify-center gap-2">
        {TASKS.map(([task, file]) => (
          <button
            type="button"
            key={file}
            aria-pressed={selected.file === file}
            onClick={() => setSelected(GUIDES.find((guide) => guide.file === file) ?? GUIDES[6])}
            className="focus-visible:outline-accent aria-pressed:border-accent/70 aria-pressed:bg-accent/15 aria-pressed:text-accent-100 min-h-10 cursor-pointer rounded-full border border-white/15 bg-white/[0.03] px-4 text-sm font-medium tracking-tight text-neutral-300 transition-colors hover:border-white/40 focus-visible:outline-2"
          >
            {task}
          </button>
        ))}
      </div>

      <div className="mt-10 flex flex-col items-center gap-10 lg:mt-14 lg:flex-row lg:justify-center lg:gap-0">
        <div className="w-[19rem] max-w-full shrink-0">
          <svg aria-hidden="true" className="absolute size-0">
            <defs>
              <linearGradient id="guide-face" x2="0" y2="1">
                <stop className="[stop-color:var(--color-neutral-700)]" />
                <stop offset="1" className="[stop-color:var(--color-neutral-900)]" />
              </linearGradient>
              <linearGradient id="guide-wall">
                <stop className="[stop-color:var(--color-accent)] [stop-opacity:0.12]" />
                <stop offset="0.88" className="[stop-color:var(--color-accent)] [stop-opacity:0.4]" />
                <stop offset="1" className="[stop-color:var(--color-accent)] [stop-opacity:0.6]" />
              </linearGradient>
              <linearGradient id="guide-hot">
                <stop className="[stop-color:var(--color-accent-100)]" />
                <stop offset="0.5" className="[stop-color:var(--color-accent)]" />
              </linearGradient>
            </defs>
          </svg>
          <p className="pl-[22%] text-[0.8125rem] text-neutral-400">
            <code className="text-neutral-200">AGENTS.md</code> lists eleven guides
          </p>
          <ul aria-label="Guides listed in AGENTS.md" className="isolate mt-2 pt-[34px] pr-10 pl-[22%]">
            {GUIDES.map((guide, index) => (
              <li key={guide.file} className="relative" style={{ zIndex: GUIDES.length - index }}>
                <button
                  type="button"
                  aria-pressed={guide === selected}
                  onClick={() => setSelected(guide)}
                  className="group focus-visible:outline-cta relative flex h-7 w-full cursor-pointer items-center px-3.5 text-left text-[0.8125rem] font-medium tracking-tight text-neutral-200 transition-transform duration-300 ease-out hover:translate-x-1.5 hover:text-white focus-visible:outline-2 aria-pressed:translate-x-10 aria-pressed:font-semibold aria-pressed:text-neutral-950 motion-reduce:transition-none"
                >
                  <Slab selected={guide === selected} />
                  {guide.name}
                </button>
              </li>
            ))}
          </ul>
        </div>

        {/* The line from the pulled plate to the card. Its height is the height of the stack. */}
        <div aria-hidden="true" className="relative hidden h-[342px] w-28 shrink-0 lg:block xl:w-36">
          <svg
            viewBox={`0 0 100 ${HEIGHT}`}
            preserveAspectRatio="none"
            fill="none"
            className="stroke-accent size-full overflow-visible"
          >
            <path
              d={`M0 ${start}C55 ${start} 45 ${HEIGHT / 2} 100 ${HEIGHT / 2}`}
              strokeWidth="1.5"
              vectorEffect="non-scaling-stroke"
            />
          </svg>
          <span className="bg-accent absolute top-1/2 -right-1 size-2 -translate-y-1/2 rounded-full" />
        </div>

        <div className="relative isolate w-full max-w-[28rem]">
          <span
            aria-hidden="true"
            className="border-accent/30 absolute inset-0 -z-10 translate-x-1.5 translate-y-1.5 rounded-2xl border bg-neutral-900"
          />
          <span
            aria-hidden="true"
            className="border-accent/15 absolute inset-0 -z-20 translate-x-3 translate-y-3 rounded-2xl border bg-neutral-900"
          />
          <article
            aria-live="polite"
            className="border-accent/50 rounded-2xl border bg-neutral-900 p-6 shadow-2xl shadow-black/50 sm:p-7"
          >
            <code className="text-accent-100 text-[0.8125rem]">agents/{selected.file}.md</code>
            <h3 className="font-heading mt-4 text-2xl font-medium tracking-[-0.03em]">{selected.title}</h3>
            <p className="mt-1.5 text-sm text-neutral-500">When you change: {selected.change}</p>
            <Opening text={selected.opening} />
            <a
              href={`${REPOSITORY_URL}/blob/main/agents/${selected.file}.md`}
              className="text-cta mt-5 inline-flex min-h-11 items-center gap-2 text-sm font-medium hover:text-white"
            >
              Read the guide <Arrow diagonal />
            </a>
          </article>
        </div>
      </div>
    </div>
  )
}
