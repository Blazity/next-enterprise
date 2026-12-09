import { cn } from "cn"

type Line =
  | { kind: "prompt"; text: string }
  | { kind: "command"; text: string }
  | { kind: "file"; text: string }
  | { kind: "error"; position: string; message: string; rule: string }
  | { kind: "summary"; text: string }
  | { kind: "note"; text: string }
  | { kind: "pass"; command: string; result: string }

// One agent session, as the terminal shows it. The two messages are the ones the lint rules print.
const SESSION: readonly Line[] = [
  { kind: "prompt", text: "Add an invoice list with a thumbnail for each customer" },
  { kind: "command", text: "pnpm lint" },
  { kind: "file", text: "features/invoices/InvoiceList.tsx" },
  {
    kind: "error",
    position: "18:11",
    message: "Render images with <Img> from @/components/Img (same props as next/image).",
    rule: "project/no-raw-img",
  },
  {
    kind: "error",
    position: "27:5",
    message:
      "Do not fetch data or call server actions from an effect. Read data in a server component through the feature's queries.ts.",
    rule: "project/no-effect-data-fetch",
  },
  { kind: "summary", text: "2 problems (2 errors, 0 warnings)" },
  { kind: "note", text: "The agent applies both fixes and runs the checks again" },
  { kind: "pass", command: "pnpm lint", result: "no problems" },
  { kind: "pass", command: "pnpm typecheck", result: "no errors" },
  { kind: "pass", command: "pnpm test", result: "16 passed" },
  { kind: "pass", command: "pnpm e2e:headless", result: "12 passed" },
]

function SessionLine({ line }: { line: Line }) {
  switch (line.kind) {
    case "prompt":
      return (
        <p className="text-white">
          <span className="text-neutral-500">Task </span>
          {line.text}
        </p>
      )
    case "command":
      return (
        <p className="mt-4 text-neutral-300">
          <span className="text-neutral-500">$ </span>
          {line.text}
        </p>
      )
    case "file":
      return <p className="mt-2 text-neutral-300 underline decoration-white/20 underline-offset-4">{line.text}</p>
    case "error":
      return (
        <div className="mt-2 grid grid-cols-[3.5rem_minmax(0,1fr)] gap-x-2 pl-2">
          <span className="text-neutral-500 tabular-nums">{line.position}</span>
          <p className="text-neutral-300">
            <span className="text-accent">error </span>
            {line.message} <span className="text-accent">{line.rule}</span>
          </p>
        </div>
      )
    case "summary":
      return <p className="text-accent mt-2">✖ {line.text}</p>
    case "note":
      return <p className="mt-4 border-t border-white/10 pt-4 font-sans text-sm text-neutral-400">{line.text}</p>
    case "pass":
      return (
        <p className="mt-2 grid grid-cols-[minmax(0,1fr)_auto] gap-x-4">
          <span className="text-neutral-300">
            <span className="text-neutral-500">$ </span>
            {line.command}
          </span>
          <span className="text-cta">✓ {line.result}</span>
        </p>
      )
  }
}

/** The hero's product view: a coding agent breaks two conventions, lint says how to fix them, the checks pass. */
export function AgentRun({ className }: { className?: string }) {
  return (
    <figure className={cn("overflow-hidden rounded-xl border border-white/10 bg-neutral-900", className)}>
      <figcaption className="flex items-center justify-between gap-4 border-b border-white/10 px-5 py-3 font-mono text-xs text-neutral-400">
        <span>Agent session</span>
        <span>feat/invoice-list</span>
      </figcaption>
      <div className="px-5 py-5 font-mono text-xs leading-5 sm:text-sm sm:leading-6">
        {SESSION.map((line, index) => (
          <SessionLine key={index} line={line} />
        ))}
      </div>
    </figure>
  )
}
