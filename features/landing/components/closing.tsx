import { cn } from "cn"
import { Image } from "@/components/image"
import { Arrow, CONTAINER, StartLink } from "@/features/landing/components/primitives"
import { DEPLOY_URL, DOCS_URL, REPOSITORY_URL, TEMPLATE_URL } from "@/features/landing/links"
import logo from "@/public/blazity-logo.svg"

const LINK_GROUPS = [
  {
    title: "Starter",
    links: [
      ["GitHub", REPOSITORY_URL],
      ["Documentation", DOCS_URL],
      ["Terraform template", "https://github.com/Blazity/next-enterprise-terraform"],
    ],
  },
  {
    title: "Blazity",
    links: [
      ["AI Workflow", "https://www.blazity.com/solutions/ai-workflow"],
      ["Atlas", "https://www.blazity.com/atlas"],
      ["blazity.com", "https://www.blazity.com/"],
    ],
  },
] as const

// The hero artwork, enlarged and turned until its plates run across the page.
const PLATES = "absolute left-1/2 w-[240%] max-w-none -translate-x-1/2 -translate-y-[34.5%] -rotate-[52deg] sm:w-[150%]"

/** The plates rise from below the page as a horizon. The wrapper keeps its shape, so the crop is the same at any width. */
function Horizon() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none relative -mt-10 aspect-[390/250] overflow-hidden mask-t-from-55% sm:aspect-[1440/520] lg:-mt-24"
    >
      <Image
        native="vector"
        src="/landing/layers.svg"
        alt=""
        width={900}
        height={900}
        loading="lazy"
        className={cn(PLATES, "opacity-70 blur-3xl")}
      />
      <Image
        native="vector"
        src="/landing/layers.svg"
        alt=""
        width={900}
        height={900}
        loading="lazy"
        className={PLATES}
      />
    </div>
  )
}

export function Closing() {
  return (
    <section aria-labelledby="closing-heading" className={cn(CONTAINER, "pt-24 pb-20 text-center lg:pt-32 lg:pb-28")}>
      <h2
        id="closing-heading"
        className="font-heading text-5xl leading-[1.05] font-medium tracking-[-0.05em] text-balance sm:text-6xl lg:text-7xl"
      >
        Start your <span className="text-accent">project.</span>
      </h2>
      <p className="mx-auto mt-6 max-w-md text-lg leading-relaxed text-neutral-300">
        Create a repository from the template and open your first pull request today.
      </p>
      <div className="mt-9 flex flex-wrap items-center justify-center gap-4 sm:gap-9">
        <StartLink href={TEMPLATE_URL}>Use template</StartLink>
        <a href={DEPLOY_URL} className="hover:text-cta inline-flex min-h-11 items-center gap-2 text-sm font-medium">
          Deploy to Vercel <Arrow diagonal />
        </a>
      </div>
    </section>
  )
}

export function Footer() {
  return (
    <footer className="border-t border-white/10">
      <div className={cn(CONTAINER, "relative z-10 grid gap-10 pt-12 sm:grid-cols-[1fr_auto] lg:pt-16")}>
        <div>
          <a href="https://www.blazity.com/" aria-label="Blazity" className="inline-block">
            <Image src={logo} alt="Blazity" className="h-8 w-auto" />
          </a>
          <p className="mt-4 max-w-xs text-sm leading-relaxed text-neutral-400">
            Next.js Enterprise is an open source starter made by Blazity, a group of Next.js architects.
          </p>
          <p className="mt-6 text-sm text-neutral-500">MIT licence</p>
        </div>
        <div className="grid grid-cols-2 gap-x-12 gap-y-8 sm:gap-x-20">
          {LINK_GROUPS.map(({ title, links }) => (
            <nav key={title} aria-label={title}>
              <p className="text-sm font-medium tracking-tight text-white">{title}</p>
              <ul className="mt-4 space-y-3 text-sm">
                {links.map(([label, href]) => (
                  <li key={href}>
                    <a href={href} className="text-neutral-400 transition-colors hover:text-white">
                      {label}
                    </a>
                  </li>
                ))}
              </ul>
            </nav>
          ))}
        </div>
      </div>
      <Horizon />
    </footer>
  )
}
