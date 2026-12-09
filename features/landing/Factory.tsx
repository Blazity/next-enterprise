import { cn } from "cn"

import { AI_WORKFLOW_URL, ATLAS_URL, FACTORY_STEPS, GATES } from "./content"
import { Eyebrow, Heading, Section } from "./Section"

export function Factory() {
  return (
    <Section id="factory">
      <div className="grid gap-12 lg:grid-cols-[minmax(0,5fr)_minmax(0,6fr)] lg:gap-16">
        <div>
          <Eyebrow>Dev factory ready</Eyebrow>
          <Heading>
            The codebase <em>a dev factory can trust</em>
          </Heading>
        </div>
        <div className="max-w-xl text-lg leading-relaxed text-neutral-300">
          <p>
            A dev factory turns tickets into pull requests. It is only as safe as the codebase it writes to. Every rule
            in this starter is a command that returns pass or fail, on a laptop and in GitHub Actions, so a pipeline
            gates on the same result a person sees.
          </p>
          <p className="mt-6 text-base text-neutral-400">
            Blazity runs this loop for clients with{" "}
            <a href={AI_WORKFLOW_URL} className="hover:text-cta text-white underline underline-offset-4">
              AI Workflow
            </a>{" "}
            and{" "}
            <a href={ATLAS_URL} className="hover:text-cta text-white underline underline-offset-4">
              Atlas
            </a>
            .
          </p>
        </div>
      </div>

      <ol className="mt-16 grid gap-px overflow-hidden rounded-xl border border-white/10 bg-white/10 sm:grid-cols-2 lg:grid-cols-6">
        {FACTORY_STEPS.map((step, index) => (
          <li
            key={step.label}
            className={cn("flex flex-col gap-2 p-5", step.ours ? "bg-neutral-800" : "bg-neutral-900")}
          >
            <span className={cn("font-mono text-xs tabular-nums", step.ours ? "text-cta" : "text-neutral-500")}>
              {String(index + 1).padStart(2, "0")}
              {step.ours ? " · this repository" : null}
            </span>
            <span className="font-heading text-lg">{step.label}</span>
            <span className="text-sm text-neutral-400">{step.detail}</span>
          </li>
        ))}
      </ol>

      <h3 className="font-heading mt-16 text-2xl">The gates on every pull request</h3>
      <ul className="mt-6 border-b border-white/10">
        {GATES.map((gate) => (
          <li
            key={gate.name}
            className="grid grid-cols-[1.5rem_minmax(0,1fr)] gap-x-2 gap-y-1 border-t border-white/10 py-4 md:grid-cols-[1.5rem_12rem_minmax(0,1fr)_auto] md:items-baseline md:gap-x-4"
          >
            <span className="text-cta font-mono" aria-hidden="true">
              ✓
            </span>
            <span className="font-heading text-lg">{gate.name}</span>
            <span className="col-start-2 text-neutral-300 md:col-start-auto">{gate.detail}</span>
            <span className="col-start-2 font-mono text-sm text-neutral-500 md:col-start-auto">{gate.command}</span>
          </li>
        ))}
      </ul>
    </Section>
  )
}
