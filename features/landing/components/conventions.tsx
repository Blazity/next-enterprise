import { cn } from "cn"
import { FeatureAnatomy } from "@/features/landing/components/feature-anatomy"
import { Guardrails } from "@/features/landing/components/guardrails"
import { Chip, CONTAINER, RuleTitle, SectionTitle, TextLink } from "@/features/landing/components/primitives"
import { PullRequestChecks } from "@/features/landing/components/pull-request-checks"
import { REPOSITORY_URL } from "@/features/landing/links"

export function Conventions() {
  return (
    <section id="principles" aria-labelledby="principles-heading" className={cn(CONTAINER, "py-20 lg:py-32")}>
      <div className="mx-auto max-w-3xl text-center">
        <SectionTitle id="principles-heading">
          Rules the repository <span className="text-accent">checks for you.</span>
        </SectionTitle>
        <p className="mx-auto mt-6 max-w-xl text-lg leading-relaxed text-pretty text-neutral-400">
          Each convention is a lint rule, a type or a test. A person or an agent that breaks one gets the reason and the
          fix in the error message.
        </p>
      </div>

      <div className="mt-14 lg:mt-20">
        <FeatureAnatomy />
        <div className="mt-10 grid gap-12 md:grid-cols-2 md:gap-12 lg:gap-24 lg:px-14">
          <article aria-labelledby="by-feature-heading">
            <RuleTitle id="by-feature-heading">Group code by feature</RuleTitle>
            <p className="mt-3 max-w-md leading-relaxed text-pretty text-neutral-400">
              A feature has one public component. Pages import it, and the rest of the folder can change without
              touching them. Shared code in <Chip>components/</Chip> and <Chip>lib/</Chip> never imports a feature.
            </p>
            <div className="mt-2">
              <TextLink href={`${REPOSITORY_URL}/blob/main/agents/modules.md`}>Read the modules guide</TextLink>
            </div>
          </article>
          <article aria-labelledby="server-first-heading">
            <RuleTitle id="server-first-heading">Start on the server</RuleTitle>
            <p className="mt-3 max-w-md leading-relaxed text-pretty text-neutral-400">
              Read data on the server and put Suspense around the smallest part worth revealing on its own, so the
              heading and filters work while the rows load. Client code starts where people interact.
            </p>
            <div className="mt-2">
              <TextLink href={`${REPOSITORY_URL}/blob/main/agents/loading.md`}>Read the loading guide</TextLink>
            </div>
          </article>
        </div>
      </div>

      <article aria-labelledby="checks-heading" className="mt-24 lg:mt-36">
        <div className="mx-auto max-w-2xl text-center">
          <RuleTitle id="checks-heading">Check every change</RuleTitle>
          <p className="mt-3 leading-relaxed text-pretty text-neutral-400">
            The commands you run locally also run on every pull request, so reviewers spend their time on behavior and
            design. <Chip>pnpm lint</Chip> fails on warnings as well as errors, and Playwright runs in three browsers.
          </p>
          <div className="mt-2 flex justify-center">
            <TextLink href={`${REPOSITORY_URL}/tree/main/.github/workflows`}>See the workflows</TextLink>
          </div>
        </div>
        <div className="mt-10">
          <PullRequestChecks />
        </div>
      </article>

      <Guardrails className="mt-24 lg:mt-36 lg:px-14" />
    </section>
  )
}
