import { Button } from "@/components/Button"

import { AgentRun } from "./AgentRun"
import { DEPLOY_URL, REPOSITORY_URL } from "./content"

export function Hero() {
  return (
    <section>
      <div className="mx-auto grid max-w-7xl items-center gap-12 px-6 py-16 lg:grid-cols-[minmax(0,5fr)_minmax(0,6fr)] lg:gap-16 lg:px-10 lg:py-24">
        <div>
          <p className="font-mono text-sm tracking-wide text-neutral-400 uppercase">Next.js Enterprise Boilerplate</p>
          <h1 className="font-heading mt-6 text-5xl leading-[1.08] tracking-tight text-balance lg:text-6xl">
            The Next.js starter where agents build and <span className="text-accent sm:block">the checks decide</span>
          </h1>
          <p className="mt-6 max-w-xl text-lg leading-relaxed text-pretty text-neutral-300">
            One way to write each thing, lint rules that tell a coding agent how to fix what it got wrong, and gates on
            every pull request. A person reviews a change that has already passed.
          </p>
          <div className="mt-10 flex flex-wrap gap-4">
            <Button href={REPOSITORY_URL}>Get started</Button>
            <Button href={DEPLOY_URL} intent="secondary">
              Deploy to Vercel
            </Button>
          </div>
          <p className="mt-6 font-mono text-xs tracking-wide text-neutral-500 uppercase">
            Open source, MIT · Next.js 16 · Claude Code, Codex, Cursor
          </p>
        </div>
        <AgentRun />
      </div>
    </section>
  )
}
