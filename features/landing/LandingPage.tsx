import { Button } from "@/components/Button"
import { Img } from "@/components/Img"
import logo from "@/public/blazity-logo.svg"

import { AgentSetup } from "./AgentSetup"
import { DEPLOY_URL, DOCS_URL, REPOSITORY_URL } from "./content"
import { Conventions } from "./Conventions"
import { Factory } from "./Factory"
import { Hero } from "./Hero"
import { Section } from "./Section"
import { Stack } from "./Stack"

const NAVIGATION = [
  { href: "#agents", label: "Agents" },
  { href: "#conventions", label: "Conventions" },
  { href: "#factory", label: "Dev factory" },
  { href: DOCS_URL, label: "Docs" },
  { href: REPOSITORY_URL, label: "GitHub" },
] as const

/** The starter's own landing page. It is one feature folder, so a project that does not want it deletes it. */
export function LandingPage() {
  return (
    <div className="min-h-screen bg-neutral-950 text-white">
      <header className="sticky top-0 z-10 border-b border-white/10 bg-neutral-950/90 backdrop-blur">
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-6 px-6 py-3 lg:px-10">
          <a href="https://blazity.com" aria-label="Blazity">
            <Img src={logo} alt="Blazity" loading="eager" className="h-8 w-auto" />
          </a>
          <nav aria-label="Main" className="flex items-center gap-6 text-sm">
            {NAVIGATION.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="hidden text-neutral-300 transition-colors hover:text-white md:inline"
              >
                {link.label}
              </a>
            ))}
            <Button href={REPOSITORY_URL} size="sm">
              Get started
            </Button>
          </nav>
        </div>
      </header>

      <main>
        <Hero />
        <AgentSetup />
        <Conventions />
        <Factory />
        <Stack />
        <Section className="flex flex-col items-start gap-8 lg:flex-row lg:items-end lg:justify-between">
          <h2 className="font-heading max-w-2xl text-4xl leading-tight tracking-tight text-balance lg:text-5xl">
            Start from a codebase that <span className="text-accent">checks the work</span>
          </h2>
          <div className="flex flex-wrap gap-4">
            <Button href={REPOSITORY_URL}>Get started</Button>
            <Button href={DEPLOY_URL} intent="secondary">
              Deploy to Vercel
            </Button>
          </div>
        </Section>
      </main>

      <footer className="border-t border-white/10">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-4 px-6 py-8 text-sm text-neutral-400 lg:px-10">
          <p>
            Made by{" "}
            <a href="https://blazity.com" className="hover:text-cta text-white underline underline-offset-4">
              Blazity
            </a>
            . Open source under the MIT licence.
          </p>
          <p className="font-mono text-xs tracking-wide uppercase">Next.js Enterprise Boilerplate</p>
        </div>
      </footer>
    </div>
  )
}
