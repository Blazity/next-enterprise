import { Metadata } from "next"
import { Button } from "@/components/Button/Button"
import { Img } from "@/components/Img/Img"

import { LP_GRID_ITEMS } from "@/lp-items"
import logo from "@/public/blazity-logo.svg"

export const metadata: Metadata = {
  title: "Next.js Enterprise Boilerplate",
  twitter: {
    card: "summary_large_image",
  },
  openGraph: {
    url: "https://next-enterprise.vercel.app/",
    images: [
      {
        width: 1200,
        height: 630,
        url: "https://raw.githubusercontent.com/Blazity/next-enterprise/main/.github/assets/project-logo.png",
      },
    ],
  },
}

const REPOSITORY_URL = "https://github.com/Blazity/next-enterprise"
const DEPLOY_URL = "https://vercel.com/new/git/external?repository-url=https://github.com/Blazity/next-enterprise"

export default function Web() {
  return (
    <>
      <header className="bg-neutral-900">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4 lg:px-10">
          <a href="https://blazity.com" aria-label="Blazity">
            <Img src={logo} alt="Blazity" sizes="117px" preload className="h-9 w-auto" />
          </a>
          <nav className="flex items-center gap-6">
            <a href="https://docs.blazity.com" className="hover:text-cta hidden text-white sm:inline">
              Docs
            </a>
            <a href={REPOSITORY_URL} className="hover:text-cta hidden text-white sm:inline">
              GitHub
            </a>
            <Button href={DEPLOY_URL} size="sm">
              Deploy now
            </Button>
          </nav>
        </div>
      </header>

      <section className="bg-neutral-950 text-white">
        <div className="mx-auto max-w-7xl px-6 py-20 lg:px-10 lg:py-28">
          <div className="flex flex-wrap gap-4 font-mono text-sm uppercase">
            <span className="border border-white px-2 py-1">Next.js 16</span>
            <span className="border-accent border px-2 py-1">Open source</span>
          </div>
          <h1 className="font-heading mt-8 max-w-3xl text-5xl leading-tight font-medium tracking-tight md:text-6xl">
            Next.js Enterprise <span className="text-accent">Boilerplate</span>
          </h1>
          <p className="mt-6 max-w-2xl text-lg leading-relaxed text-neutral-200">
            A production-ready Next.js starter with strict TypeScript, testing at every level, CI checks on every pull
            request, and a setup that coding agents can work in from the first commit.
          </p>
          <div className="mt-10 flex flex-wrap gap-4">
            <Button href={REPOSITORY_URL}>Get started</Button>
            <Button href={DEPLOY_URL} intent="secondary">
              Deploy now
            </Button>
          </div>
        </div>
      </section>

      <section>
        <div className="mx-auto max-w-7xl px-6 py-20 lg:px-10">
          <p className="font-mono text-sm text-neutral-700 uppercase">What&apos;s included</p>
          <h2 className="font-heading mt-4 max-w-2xl text-4xl font-medium tracking-tight">
            Everything a team needs to ship and keep shipping
          </h2>
          <div className="mt-12 grid gap-px overflow-hidden border border-neutral-200 bg-neutral-200 sm:grid-cols-2 lg:grid-cols-3">
            {LP_GRID_ITEMS.map((singleItem) => (
              <div key={singleItem.title} className="flex flex-col gap-3 bg-white p-8">
                <div className="bg-accent-50 text-accent flex size-11 items-center justify-center">
                  {singleItem.icon}
                </div>
                <h3 className="font-heading text-xl font-semibold">{singleItem.title}</h3>
                <p className="text-neutral-700">{singleItem.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  )
}
