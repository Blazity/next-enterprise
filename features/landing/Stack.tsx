import { STACK } from "./content"
import { Eyebrow, Heading, Section } from "./Section"

export function Stack() {
  return (
    <Section id="stack">
      <Eyebrow>What&apos;s included</Eyebrow>
      <Heading className="max-w-3xl">
        A production stack, <em>set up and wired together</em>
      </Heading>
      <div className="mt-12 grid gap-x-12 gap-y-10 sm:grid-cols-2 lg:grid-cols-4">
        {STACK.map((column) => (
          <div key={column.group}>
            <h3 className="font-mono text-sm tracking-wide text-neutral-400 uppercase">{column.group}</h3>
            <ul className="mt-4 border-b border-white/10">
              {column.items.map((item) => (
                <li key={item} className="border-t border-white/10 py-3 text-neutral-200">
                  {item}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </Section>
  )
}
