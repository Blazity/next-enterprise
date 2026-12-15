import { cn } from "cn"
import { Arrow, Dots } from "@/features/landing/components/primitives"

const FILES = [
  { name: "invoices-section.tsx", open: true },
  { name: "invoice-filters.tsx", open: false },
  { name: "invoice-list.tsx", open: false },
  { name: "queries.ts", open: false },
  { name: "billing.ts", open: false },
]

// Each file is a plate drawn as a slab in an isometric stack. The numbers are in the units of the viewBox.
const WIDE = { width: 500, page: 176, center: 152, halfWidth: 112, halfHeight: 34, depth: 9, first: 84, step: 47 }
// A narrow column gets smaller plates and two-line labels, so the text keeps a readable size.
const COMPACT = { width: 350, page: 188, center: 112, halfWidth: 72, halfHeight: 24, depth: 8, first: 74, step: 41 }
const BLOCKED = 3

type Geometry = typeof WIDE

function Plate({ y, open, geometry }: { y: number; open: boolean; geometry: Geometry }) {
  const { center, halfWidth, halfHeight, depth } = geometry
  const left = center - halfWidth
  const right = center + halfWidth
  const top = `${left},${y} ${center},${y - halfHeight} ${right},${y} ${center},${y + halfHeight}`
  const side = `${left},${y} ${center},${y + halfHeight} ${right},${y} ${right},${y + depth} ${center},${y + halfHeight + depth} ${left},${y + depth}`
  return (
    <g strokeLinejoin="round" strokeWidth="1.25" className={open ? "stroke-accent" : "stroke-neutral-600"}>
      <polygon points={side} className={open ? "fill-accent/40" : "fill-neutral-900"} />
      <polygon points={top} className={open ? "fill-accent/25" : "fill-neutral-800"} />
    </g>
  )
}

/** The files of one feature as a stack of plates: a page may import the top one only. */
function Repository({ compact = false, className }: { compact?: boolean; className?: string }) {
  const geometry = compact ? COMPACT : WIDE
  const { width, page, center, halfWidth, halfHeight, depth, first, step } = geometry
  const last = first + (FILES.length - 1) * step
  const blocked = first + BLOCKED * step
  const edge = center + halfWidth
  const code = cn("font-mono", compact ? "text-[12.5px]" : "text-[11.5px]")
  return (
    <svg
      role="img"
      aria-label="The invoices feature as a stack of files. The page imports invoices-section.tsx, the public component. An import of queries.ts, a private file, is blocked."
      viewBox={`0 0 ${width} ${last + halfHeight + depth + 8}`}
      fill="none"
      className={cn("w-full", className)}
    >
      <rect x="0.5" y="0.5" width={page} height="30" rx="8" className="fill-neutral-950 stroke-neutral-600" />
      <text x="12" y="20" className={cn(code, "fill-neutral-200")}>
        app/invoices/page.tsx
      </text>

      {/* The allowed import ends on the public plate. */}
      <path d={`M40 31V${first}`} strokeWidth="1.5" className="stroke-cta" />
      {/* The blocked import stops short of a private plate. */}
      <path d={`M16 31V${blocked - 12}q0 12 12 12`} strokeWidth="1.5" strokeDasharray="4 4" className="stroke-accent" />

      {FILES.map((file, index) => index)
        .reverse()
        .map((index) => (
          <Plate key={index} y={first + index * step} open={FILES[index]?.open ?? false} geometry={geometry} />
        ))}

      <circle cx="40" cy={first} r="4.5" className="fill-cta" />
      <g transform={`translate(34 ${blocked})`} strokeWidth="1.75" strokeLinecap="round" className="stroke-accent">
        <circle r="8" className="fill-neutral-950" />
        <path d="m-3-3 6 6m0-6-6 6" />
      </g>

      {FILES.map((file, index) => {
        const y = first + index * step
        const name = cn(code, file.open ? "fill-white" : "fill-neutral-400")
        const access = cn("font-sans", file.open ? "fill-cta" : "fill-neutral-500")
        return compact ? (
          <g key={file.name}>
            <text x={edge + 12} y={y - 1} className={name}>
              {file.name}
            </text>
            <text x={edge + 12} y={y + 14} className={cn(access, "text-[11.5px]")}>
              {file.open ? "public" : "private"}
            </text>
          </g>
        ) : (
          <g key={file.name}>
            <path d={`M${edge + 6} ${y}H${edge + 28}`} strokeDasharray="2 4" className="stroke-neutral-600" />
            <text x={edge + 36} y={y + 4} className={name}>
              {file.name}
            </text>
            <text x={width} y={y + 4} textAnchor="end" className={cn(access, "text-[11px]")}>
              {file.open ? "public" : "private"}
            </text>
          </g>
        )
      })}
    </svg>
  )
}

function Note({ tone, children }: { tone: "ready" | "pending"; children: React.ReactNode }) {
  return (
    <span className="flex shrink-0 items-center gap-2 text-xs text-neutral-400">
      <span aria-hidden="true" className={cn("size-1.5 rounded-full", tone === "ready" ? "bg-cta" : "bg-accent")} />
      {children}
    </span>
  )
}

/** The same feature in the browser: the heading and filters are there at once, the rows arrive in a boundary. */
function Browser() {
  return (
    <div className="w-full max-w-[27rem] rounded-xl border border-white/15 bg-neutral-950 shadow-2xl shadow-black/40">
      <div className="flex items-center gap-3 border-b border-white/10 px-4 py-2.5">
        <span aria-hidden="true" className="flex gap-1.5">
          <span className="size-2 rounded-full bg-neutral-700" />
          <span className="size-2 rounded-full bg-neutral-700" />
          <span className="size-2 rounded-full bg-neutral-700" />
        </span>
        <code className="min-w-0 flex-1 truncate rounded-md bg-white/5 px-2.5 py-1 text-[0.6875rem] text-neutral-400">
          localhost:3000/invoices
        </code>
      </div>
      <div className="space-y-4 p-5">
        <div className="flex items-center justify-between gap-3">
          <p className="font-heading text-lg font-medium tracking-tight">Invoices</p>
          <Note tone="ready">Ready at once</Note>
        </div>
        <div aria-hidden="true" className="flex items-center gap-2 text-xs">
          <span className="rounded-full bg-white/10 px-3 py-1.5 text-white">All</span>
          <span className="rounded-full border border-white/10 px-3 py-1.5 text-neutral-400">Open</span>
          <span className="rounded-full border border-white/10 px-3 py-1.5 text-neutral-400">Paid</span>
          <span className="ml-auto h-7 w-24 rounded-md border border-white/10 sm:w-28" />
        </div>
        <div className="border-accent/70 relative rounded-xl border border-dashed px-4 pt-5 pb-2">
          <code className="text-accent absolute -top-2.5 left-3 bg-neutral-950 px-1.5 text-[0.6875rem]">
            {"<Suspense>"}
          </code>
          <span className="absolute -top-2.5 right-3 bg-neutral-950 px-1.5">
            <Note tone="pending">Streams in</Note>
          </span>
          <ul aria-hidden="true" className="divide-y divide-white/5">
            {["w-[46%]", "w-[34%]", "w-[52%]"].map((width) => (
              <li key={width} className="flex h-10 items-center gap-3">
                <span className={cn("h-2 rounded-full bg-white/15", width)} />
                <span className="ml-auto h-2 w-12 rounded-full bg-white/10" />
                <span className="h-2 w-8 rounded-full bg-white/10" />
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  )
}

export function FeatureAnatomy() {
  return (
    <figure className="relative isolate overflow-hidden rounded-3xl border border-white/10 bg-neutral-900/60">
      <Dots className="mask-radial-from-20% mask-radial-to-90%" />
      <div className="grid items-center gap-10 px-5 py-10 sm:px-10 lg:grid-cols-[1fr_auto_1fr] lg:gap-8 lg:px-14 lg:py-14">
        <div className="flex flex-col items-center gap-6">
          <Repository compact className="max-w-[22rem] xl:hidden" />
          <Repository className="hidden max-w-[31rem] xl:block" />
          <p className="flex max-w-[22rem] gap-3 text-xs leading-relaxed text-neutral-400 xl:max-w-[31rem]">
            <span aria-hidden="true" className="text-accent mt-px">
              ✕
            </span>
            <code className="min-w-0 wrap-anywhere">
              <span className="block text-neutral-200">project/module-boundaries</span>
              Import this feature through @/features/invoices/components/invoices-section. Keep its other files private.
            </code>
          </p>
        </div>
        <span
          aria-hidden="true"
          className="text-accent mx-auto grid size-10 rotate-90 place-items-center rounded-full border border-white/15 bg-neutral-950 lg:rotate-0"
        >
          <Arrow />
        </span>
        <div className="flex justify-center">
          <Browser />
        </div>
      </div>
      <figcaption className="sr-only">
        One feature seen twice: as files in the repository and as the page it renders in the browser.
      </figcaption>
    </figure>
  )
}
