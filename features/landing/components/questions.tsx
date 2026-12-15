import { cn } from "cn"
import { Chip, CONTAINER, SectionTitle, TextLink } from "@/features/landing/components/primitives"
import { DOCS_URL } from "@/features/landing/links"

const QUESTIONS = [
  {
    question: "What do I need to run it locally?",
    answer: (
      <>
        Node.js 22 or 24 and pnpm. In your new repository, run <Chip>pnpm install</Chip> and then <Chip>pnpm dev</Chip>.
        Open <Chip>localhost:3000</Chip>. The starter runs without an account or API key.
      </>
    ),
  },
  {
    question: "Do I need a coding agent?",
    answer:
      "No. The guides are plain Markdown that people can read too. The same lint rules, type checks and tests apply to every pull request, whoever wrote the code.",
  },
  {
    question: "Can I use my own database?",
    answer:
      "Yes. The starter ships without one. A feature keeps its storage in one module, so you connect your database there and the rest of the feature does not change.",
  },
  {
    question: "Can I deploy outside Vercel?",
    answer: (
      <>
        Yes. Run <Chip>pnpm build</Chip> and <Chip>pnpm start</Chip> on a Node.js host. For AWS, Blazity maintains a
        separate{" "}
        <a
          className="text-cta underline underline-offset-4 hover:text-white"
          href="https://github.com/Blazity/next-enterprise-terraform"
        >
          Terraform template
        </a>
        .
      </>
    ),
  },
]

export function Questions() {
  return (
    <section id="questions" aria-labelledby="questions-heading" className={cn(CONTAINER, "py-20 lg:py-32")}>
      <div className="mx-auto max-w-3xl">
        <div className="text-center">
          <SectionTitle id="questions-heading">
            Before you <span className="text-accent">start.</span>
          </SectionTitle>
        </div>
        <div className="mt-10 border-y border-white/10 lg:mt-14">
          {QUESTIONS.map(({ question, answer }, index) => (
            <details className="group border-white/10 not-last:border-b" key={question} open={index === 0}>
              <summary className="focus-visible:outline-accent flex min-h-18 cursor-pointer list-none items-center justify-between gap-5 py-4 text-lg font-medium tracking-tight transition-colors hover:text-white focus-visible:outline-2 [&::-webkit-details-marker]:hidden">
                {question}
                <svg
                  aria-hidden="true"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                  strokeWidth="1.5"
                  className="size-5 shrink-0 text-neutral-400 transition-transform group-open:rotate-45"
                >
                  <path d="M4 12h16M12 4v16" />
                </svg>
              </summary>
              <p className="max-w-prose pb-7 leading-relaxed text-pretty text-neutral-300">{answer}</p>
            </details>
          ))}
        </div>
        <div className="mt-4 flex justify-center">
          <TextLink href={DOCS_URL}>Read the docs</TextLink>
        </div>
      </div>
    </section>
  )
}
