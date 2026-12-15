import { cn } from "cn"
import { Image } from "@/components/image"
import { CopyCommand } from "@/features/landing/components/copy-command"
import { Chip, CONTAINER } from "@/features/landing/components/primitives"
import { DEPLOY_URL, TEMPLATE_URL } from "@/features/landing/links"

// Technology marks from Simple Icons (CC0), served locally.
const TOOLS = [
  ["nextdotjs", "Next.js 16", "https://nextjs.org/"],
  ["react", "React 19", "https://react.dev/"],
  ["typescript", "TypeScript", "https://www.typescriptlang.org/"],
  ["tailwindcss", "Tailwind CSS 4", "https://tailwindcss.com/"],
  ["vitest", "Vitest", "https://vitest.dev/"],
  ["storybook", "Storybook", "https://storybook.js.org/"],
] as const

export function QuickStart() {
  return (
    <section id="start" aria-labelledby="start-heading" className="border-y border-white/10 bg-white/[0.02]">
      <div className={cn(CONTAINER, "grid items-center gap-8 py-12 lg:grid-cols-[5fr_7fr] lg:gap-16 lg:py-16")}>
        <div>
          <h2 id="start-heading" className="font-heading text-3xl leading-tight font-medium tracking-[-0.04em]">
            Start in two commands
          </h2>
          <p className="mt-4 max-w-md leading-relaxed text-neutral-400">
            Create the project from the template, then start the development server at <Chip>localhost:3000</Chip>. It
            needs Node.js 22 or 24 and pnpm, and no account or API key.
          </p>
          <p className="mt-5 text-sm text-neutral-500">
            Or{" "}
            <a href={TEMPLATE_URL} className="text-neutral-200 underline underline-offset-4 hover:text-white">
              create a repository on GitHub
            </a>{" "}
            or{" "}
            <a href={DEPLOY_URL} className="text-neutral-200 underline underline-offset-4 hover:text-white">
              deploy to Vercel
            </a>
            .
          </p>
        </div>
        <div className="min-w-0 divide-y divide-white/10 rounded-2xl border border-white/10 bg-neutral-950 shadow-2xl shadow-black/40">
          <CopyCommand
            label="Create the project"
            command="pnpm create next-app -e https://github.com/Blazity/next-enterprise my-app"
          />
          <CopyCommand label="Start the development server" command="cd my-app && pnpm dev" />
        </div>
      </div>
      <div className="border-t border-white/10">
        <ul
          aria-label="What's included"
          className={cn(CONTAINER, "grid grid-cols-3 gap-y-5 py-6 lg:flex lg:items-center lg:justify-between")}
        >
          {TOOLS.map(([mark, name, url]) => (
            <li key={mark}>
              <a
                href={url}
                className="flex min-h-11 flex-col items-center justify-center gap-2 text-xs font-medium tracking-tight text-neutral-400 transition-colors hover:text-white sm:text-sm lg:flex-row lg:gap-2.5"
              >
                <Image native="vector" alt="" width={24} height={24} src={`/landing/${mark}.svg`} className="size-6" />
                {name}
              </a>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
