import { AGENT_SETUP, FEATURE_FILES } from "./content"
import { Eyebrow, Heading, Section } from "./Section"

export function AgentSetup() {
  return (
    <Section id="agents" className="grid gap-12 lg:grid-cols-[minmax(0,5fr)_minmax(0,6fr)] lg:gap-16">
      <div>
        <Eyebrow>For coding agents</Eyebrow>
        <Heading>
          What an agent needs is <em>already in the repository</em>
        </Heading>
        <p className="mt-6 max-w-md text-lg leading-relaxed text-neutral-300">
          Open the project in Claude Code, Codex or Cursor and start with a task. There is nothing to set up first.
        </p>
        <figure className="mt-10 max-w-md overflow-hidden rounded-xl border border-white/10 bg-neutral-900">
          <figcaption className="border-b border-white/10 px-5 py-3 font-mono text-xs text-neutral-400">
            features/notes
          </figcaption>
          <ul className="px-5 py-3 font-mono text-xs leading-5 sm:text-sm">
            {FEATURE_FILES.map((entry) => (
              <li key={entry.file} className="grid grid-cols-[minmax(0,11rem)_minmax(0,1fr)] gap-x-4 py-1.5">
                <span className="truncate text-white">{entry.file}</span>
                <span className="font-sans text-neutral-400">{entry.role}</span>
              </li>
            ))}
          </ul>
        </figure>
      </div>
      <ol className="border-b border-white/10">
        {AGENT_SETUP.map((item, index) => (
          <li key={item.title} className="grid grid-cols-[3rem_minmax(0,1fr)] gap-x-2 border-t border-white/10 py-6">
            <span className="text-accent font-mono text-lg tabular-nums">{String(index + 1).padStart(2, "0")}.</span>
            <div>
              <h3 className="font-heading text-xl">{item.title}</h3>
              <p className="mt-2 leading-relaxed text-neutral-300">{item.description}</p>
            </div>
          </li>
        ))}
      </ol>
    </Section>
  )
}
