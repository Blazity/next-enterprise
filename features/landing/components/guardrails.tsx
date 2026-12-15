import { cn } from "cn"
import { Chip, RuleTitle, TextLink } from "@/features/landing/components/primitives"
import { REPOSITORY_URL } from "@/features/landing/links"

const DAYS = [0, 1, 2, 3, 4, 5, 6]

// The drawing scales with its column, so the labels are larger where the column is narrow.
const LABEL = "font-sans text-[17px] stroke-none sm:text-[12.5px] lg:text-[15px] xl:text-[12.5px]"

/** Seven plates in a row: a release crosses one a day and can be installed after the last. */
function SevenDays() {
  return (
    <svg
      role="img"
      aria-label="A release waits seven days after it is published before it can be installed."
      viewBox="0 0 480 144"
      fill="none"
      className="w-full max-w-[30rem]"
    >
      <path d="M36 66H444" strokeDasharray="3 5" strokeWidth="1.5" className="stroke-accent/70" />
      {DAYS.map((day) => {
        const x = 36 + day * 68
        const last = day === 6
        return (
          <g key={day} strokeLinejoin="round" strokeWidth="1.25" className={last ? "stroke-cta" : "stroke-neutral-600"}>
            <polygon
              points={`${x - 32},66 ${x},50 ${x + 32},66 ${x + 32},73 ${x},89 ${x - 32},73`}
              className="fill-neutral-950"
            />
            <polygon
              points={`${x - 32},66 ${x},50 ${x + 32},66 ${x + 32},73 ${x},89 ${x - 32},73`}
              className={last ? "fill-cta/30" : "fill-neutral-900"}
            />
            <polygon
              points={`${x - 32},66 ${x},50 ${x + 32},66 ${x},82`}
              className={last ? "fill-cta/20" : "fill-neutral-800"}
            />
          </g>
        )
      })}
      <rect x="27" y="14" width="18" height="18" rx="4" strokeWidth="1.5" className="fill-accent/25 stroke-accent" />
      <path d="M36 32v18" strokeWidth="1.5" className="stroke-accent" />
      <circle cx="444" cy="66" r="4" className="fill-cta" />
      <text x="54" y="28" className={cn(LABEL, "fill-neutral-300")}>
        Release published
      </text>
      <text x="4" y="116" className={cn(LABEL, "fill-neutral-500")}>
        Day 1
      </text>
      <text x="476" y="116" textAnchor="end" className={cn(LABEL, "fill-cta")}>
        Day 7
      </text>
      <text x="476" y="138" textAnchor="end" className={cn(LABEL, "fill-neutral-300")}>
        Can be installed
      </text>
    </svg>
  )
}

/** An inline directive as an editor would show it, with the lint message under it. */
function Directive() {
  return (
    <div className="w-full max-w-[30rem] font-mono text-[0.8125rem] leading-7">
      <p className="flex gap-4">
        <span aria-hidden="true" className="w-4 shrink-0 text-right text-neutral-600 select-none">
          7
        </span>
        <span className="decoration-accent min-w-0 wrap-anywhere text-neutral-200 underline decoration-wavy underline-offset-4">
          {"// eslint-disable-next-line"}
        </span>
      </p>
      <p className="flex gap-4">
        <span aria-hidden="true" className="w-4 shrink-0 text-right text-neutral-600 select-none">
          8
        </span>
        <span className="min-w-0 wrap-anywhere text-neutral-500">const invoices: any = await res.json()</span>
      </p>
      <p className="border-accent mt-3 ml-8 border-l-2 pl-4 font-sans text-sm leading-relaxed text-neutral-300">
        Fix the code instead of disabling the rule.
        <code className="mt-0.5 block text-xs text-neutral-500">project/no-lint-directive</code>
      </p>
    </div>
  )
}

function Rule({
  id,
  title,
  link,
  href,
  visual,
  children,
}: {
  id: string
  title: string
  link: string
  href: string
  visual: React.ReactNode
  children: React.ReactNode
}) {
  return (
    <article aria-labelledby={id} className="flex flex-col">
      <div className="flex min-h-36 items-center">{visual}</div>
      <div className="mt-8">
        <RuleTitle id={id}>{title}</RuleTitle>
        <p className="mt-3 max-w-md leading-relaxed text-pretty text-neutral-400">{children}</p>
        <div className="mt-2">
          <TextLink href={`${REPOSITORY_URL}/${href}`}>{link}</TextLink>
        </div>
      </div>
    </article>
  )
}

export function Guardrails({ className }: { className?: string }) {
  return (
    <div className={cn("grid gap-16 lg:grid-cols-2 lg:gap-24", className)}>
      <Rule
        id="release-age-heading"
        title="Dependencies wait seven days"
        link="Open pnpm-workspace.yaml"
        href="blob/main/pnpm-workspace.yaml"
        visual={<SevenDays />}
      >
        pnpm installs only versions published at least a week ago, so a compromised release has time to be caught. The
        setting is <Chip>minimumReleaseAge: 10080</Chip>, and Renovate waits the same seven days before it opens a
        security update.
      </Rule>
      <Rule
        id="no-exceptions-heading"
        title="No local exceptions"
        link="Open the lint configuration"
        href="blob/main/eslint.config.mjs"
        visual={<Directive />}
      >
        Inline disable comments have no effect, and stopgap notes such as TODO and FIXME fail the lint run. An exception
        lives in the lint configuration, where a reviewer sees it with its reason.
      </Rule>
    </div>
  )
}
