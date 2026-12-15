import { cn } from "cn"
import { CheckExamples } from "@/features/landing/components/check-examples"
import { Check, Dots } from "@/features/landing/components/primitives"

// The steps of the two workflows in .github/workflows.
const WORKFLOWS = [
  { file: "check.yml", steps: ["Lint", "Format", "Types", "Unit tests", "Storybook"] },
  { file: "playwright.yml", steps: ["Chromium", "Firefox", "WebKit"] },
]

/** Where the line from the pull request splits in two, or where the two lines join again. */
function Fork({ join = false }: { join?: boolean }) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 48 100"
      preserveAspectRatio="none"
      fill="none"
      className={cn("stroke-accent hidden h-full w-14 shrink-0 xl:block", join && "-scale-x-100")}
    >
      <path d="M0 50C30 50 18 22 48 22M0 50C30 50 18 78 48 78" strokeWidth="1.5" vectorEffect="non-scaling-stroke" />
    </svg>
  )
}

export function PullRequestChecks() {
  return (
    <div>
      <figure className="relative isolate overflow-hidden rounded-3xl border border-white/10 bg-neutral-900/60">
        <Dots className="mask-radial-from-20% mask-radial-to-90%" />
        <div className="flex flex-col gap-6 px-5 pt-8 pb-20 sm:px-10 sm:pt-10 xl:h-56 xl:flex-row xl:items-stretch xl:gap-0 xl:pt-8">
          <div className="flex items-center">
            <div className="rounded-xl border border-white/15 bg-neutral-950 px-4 py-3">
              <p className="flex items-center gap-2.5 text-sm font-medium tracking-tight">
                <svg
                  aria-hidden="true"
                  viewBox="0 0 16 16"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.4"
                  className="text-accent size-4"
                >
                  <circle cx="4" cy="3.5" r="1.75" />
                  <circle cx="4" cy="12.5" r="1.75" />
                  <circle cx="12" cy="12.5" r="1.75" />
                  <path d="M4 5.25v5.5M12 10.75V7a2.5 2.5 0 0 0-2.5-2.5H8m1.5-1.75L7.75 4.5 9.5 6.25" />
                </svg>
                Pull request
              </p>
              <p className="mt-1 text-xs text-neutral-500">Yours or an agent&apos;s</p>
            </div>
          </div>
          <Fork />
          <ul className="grid min-w-0 flex-1 gap-6 sm:grid-cols-2 xl:flex xl:flex-col xl:justify-around xl:gap-0">
            {WORKFLOWS.map(({ file, steps }) => (
              <li
                key={file}
                className="border-accent/60 relative flex flex-col gap-2 border-l pl-5 sm:flex-row sm:flex-wrap sm:content-start sm:items-center xl:h-[44%] xl:flex-nowrap xl:justify-between xl:border-l-0 xl:pl-0"
              >
                <span
                  aria-hidden="true"
                  className="bg-accent absolute inset-x-0 top-1/2 -z-10 hidden h-[1.5px] xl:block"
                />
                <code className="rounded-md py-1 text-xs text-neutral-400 sm:w-full xl:w-auto xl:bg-neutral-900 xl:px-2.5">
                  {file}
                </code>
                {steps.map((step) => (
                  <span
                    key={step}
                    className="flex w-fit items-center gap-2 rounded-full border border-white/15 bg-neutral-950 py-1.5 pr-3.5 pl-2.5 text-[0.8125rem] font-medium tracking-tight whitespace-nowrap text-neutral-200"
                  >
                    <Check className="text-cta size-3.5" />
                    {step}
                  </span>
                ))}
                <span aria-hidden="true" className="hidden xl:block" />
              </li>
            ))}
          </ul>
          <Fork join />
          <div className="flex items-center">
            <p className="bg-cta flex items-center gap-2 rounded-full py-2.5 pr-5 pl-4 text-sm font-medium tracking-tight text-neutral-950">
              <Check />
              Ready for review
            </p>
          </div>
        </div>
        <figcaption className="sr-only">
          A pull request runs two workflows, check.yml and playwright.yml. When both pass, it is ready for review.
        </figcaption>
      </figure>
      <div className="relative mx-auto -mt-14 max-w-3xl px-3 sm:px-6">
        <CheckExamples />
      </div>
    </div>
  )
}
