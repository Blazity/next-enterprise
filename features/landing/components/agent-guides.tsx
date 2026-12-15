import { cn } from "cn"
import { GuideStack } from "@/features/landing/components/guide-stack"
import { Chip, CONTAINER, SectionTitle, TextLink } from "@/features/landing/components/primitives"
import { REPOSITORY_URL } from "@/features/landing/links"

export function AgentGuides() {
  return (
    <section id="agents" aria-labelledby="agents-heading" className="border-y border-white/10 bg-white/[0.02]">
      <div className={cn(CONTAINER, "py-20 lg:py-28")}>
        <div className="mx-auto max-w-3xl text-center">
          <SectionTitle id="agents-heading">
            A short index. <span className="text-accent">Eleven task guides.</span>
          </SectionTitle>
          <p className="mx-auto mt-6 max-w-xl text-lg leading-relaxed text-pretty text-neutral-400">
            <Chip>AGENTS.md</Chip> points a coding agent to the guides that match the change. Pick a task to see where
            it leads. It works with Claude Code, Codex and Cursor.
          </p>
          <div className="mt-4 flex justify-center">
            <TextLink href={`${REPOSITORY_URL}/blob/main/AGENTS.md`}>Read AGENTS.md</TextLink>
          </div>
        </div>
        <div className="mt-10 lg:mt-12">
          <GuideStack />
        </div>
      </div>
    </section>
  )
}
