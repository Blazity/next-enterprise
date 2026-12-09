import { CONVENTIONS } from "./content"
import { Eyebrow, Heading, Section } from "./Section"

export function Conventions() {
  return (
    <Section id="conventions">
      <Eyebrow>Conventions, enforced</Eyebrow>
      <Heading className="max-w-3xl">
        One way to write each thing, and <em>a rule that holds it</em>
      </Heading>
      <p className="mt-6 max-w-2xl text-lg leading-relaxed text-neutral-300">
        A convention that is only written down drifts. Here each one is a lint rule, and its message says what to do
        instead, so an agent can fix the problem from the lint output alone.
      </p>
      <dl className="mt-12 border-b border-white/10">
        {CONVENTIONS.map((convention) => (
          <div
            key={convention.task}
            className="grid gap-x-8 gap-y-2 border-t border-white/10 py-5 md:grid-cols-[10rem_minmax(0,1fr)_17rem] md:items-baseline"
          >
            <dt className="font-heading text-lg">{convention.task}</dt>
            <dd className="text-neutral-300">{convention.way}</dd>
            <dd className="font-mono text-sm text-neutral-400 md:text-right">{convention.rule}</dd>
          </div>
        ))}
      </dl>
      <p className="mt-6 text-sm text-neutral-400">
        The table shows six of the rules. AGENTS.md has the full list, and pnpm lint fails on warnings as well as
        errors.
      </p>
    </Section>
  )
}
