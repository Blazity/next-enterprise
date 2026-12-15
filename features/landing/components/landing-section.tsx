import { Image } from "@/components/image"
import { AgentGuides } from "@/features/landing/components/agent-guides"
import { Closing, Footer } from "@/features/landing/components/closing"
import { Conventions } from "@/features/landing/components/conventions"
import { Hero } from "@/features/landing/components/hero"
import { Arrow } from "@/features/landing/components/primitives"
import { Questions } from "@/features/landing/components/questions"
import { QuickStart } from "@/features/landing/components/quick-start"
import { DOCS_URL, REPOSITORY_URL } from "@/features/landing/links"
import logo from "@/public/blazity-logo.svg"

const NAVIGATION = [
  { href: "#start", label: "Quick start" },
  { href: "#principles", label: "Principles" },
  { href: "#agents", label: "For agents" },
  { href: "#questions", label: "FAQ" },
]

export function LandingSection() {
  return (
    <div
      data-landing=""
      className="[&_a:focus-visible]:outline-accent min-h-screen bg-neutral-950 text-white [&_a:focus-visible]:outline-2 [&_a:focus-visible]:outline-offset-4"
    >
      <header className="border-b border-white/10">
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-5 px-5 py-5 sm:px-8 lg:px-10">
          <a href="https://www.blazity.com/" aria-label="Blazity">
            <Image src={logo} alt="Blazity" loading="eager" className="h-8 w-auto sm:h-9" />
          </a>
          <nav
            aria-label="Main"
            className="flex items-center gap-5 text-sm font-medium tracking-tight text-neutral-300 sm:gap-8"
          >
            {NAVIGATION.map((link) => (
              <a key={link.href} href={link.href} className="hidden transition-colors hover:text-white md:inline">
                {link.label}
              </a>
            ))}
            <a href={DOCS_URL} className="inline-flex items-center gap-1 hover:text-white">
              Docs <Arrow diagonal />
            </a>
            <a
              href={REPOSITORY_URL}
              className="hover:text-cta inline-flex items-center gap-2 text-white md:border-l md:border-white/15 md:pl-8"
            >
              <Image native="vector" src="/landing/github.svg" alt="" width={18} height={18} loading="eager" />
              GitHub
            </a>
          </nav>
        </div>
      </header>
      <main>
        <Hero />
        <QuickStart />
        <Conventions />
        <AgentGuides />
        <Questions />
        <Closing />
      </main>
      <Footer />
    </div>
  )
}
