import { Button } from "@/components/button"
import { Image } from "@/components/image"
import logo from "@/public/blazity-logo.svg"

export function WelcomeSection() {
  return (
    <main className="min-h-dvh bg-neutral-950 text-white">
      <div className="mx-auto flex min-h-dvh max-w-2xl flex-col justify-center px-6 py-16">
        <a href="https://www.blazity.com" className="focus-visible:outline-accent w-fit focus-visible:outline-2">
          <Image src={logo} alt="Blazity" loading="eager" className="h-8 w-auto" />
        </a>
        <h1 className="font-heading mt-12 text-5xl leading-none font-medium tracking-tight sm:text-6xl">
          Next.js <span className="text-accent">Enterprise</span>
        </h1>
        <p className="mt-6 text-lg leading-relaxed text-neutral-300">Your starter is running. Make it your own.</p>

        <h2 className="font-heading mt-12 text-xl font-medium">Ask your coding agent</h2>
        <p className="mt-2 leading-relaxed text-neutral-400">
          Open this project in Claude Code, Codex, Cursor or another agent and paste this prompt.
        </p>
        <p className="border-accent mt-4 border-l-2 pl-4 text-lg leading-relaxed select-all">
          Turn this starter into my own project. Read AGENTS.md first.
        </p>

        <h2 className="font-heading mt-10 text-xl font-medium">Or start by hand</h2>
        <p className="mt-2 leading-relaxed text-neutral-400">
          This page is <code className="text-sm wrap-anywhere text-white">features/welcome</code>. Build your first
          feature beside it, render it in <code className="text-sm text-white">app/page.tsx</code> and delete this one.
        </p>

        <div className="mt-12 flex flex-wrap gap-4">
          <Button href="https://docs.blazity.com/next-enterprise">Read the docs</Button>
          <Button href="https://github.com/Blazity/next-enterprise" intent="secondary">
            View on GitHub
          </Button>
        </div>
      </div>
    </main>
  )
}
