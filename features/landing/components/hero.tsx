import { cn } from "cn"
import { Image } from "@/components/image"
import styles from "@/features/landing/components/hero.module.css"
import { Arrow, CONTAINER, StartLink } from "@/features/landing/components/primitives"
import { TEMPLATE_URL } from "@/features/landing/links"

export function Hero() {
  return (
    <section className="relative isolate overflow-hidden">
      <div className={cn(CONTAINER, "relative pt-14 sm:pt-20 md:py-24 lg:py-28 xl:py-32")}>
        <h1 className="font-heading text-[clamp(3.35rem,18.6vw,6.6rem)] leading-[0.99] font-[520] tracking-[-0.058em] md:text-[clamp(4.5rem,8.5vw,7.75rem)]">
          Next.js <span className="text-accent block">Enterprise</span>
        </h1>
        <p className="mt-7 max-w-[25em] text-lg leading-relaxed tracking-[-0.02em] text-pretty text-neutral-300 sm:text-xl md:max-w-[45%] lg:text-[1.35rem]">
          A starter for teams and coding agents.
          <br className="hidden xl:block" /> Lint, type checks and tests on every pull request.
        </p>
        <div className="mt-8 flex flex-wrap items-center gap-x-4 gap-y-3 sm:gap-x-9 lg:mt-10">
          <StartLink href={TEMPLATE_URL}>Use template</StartLink>
          <a
            href="#start"
            className="hover:text-cta inline-flex min-h-11 items-center gap-1.5 text-sm font-medium tracking-tight sm:text-base"
          >
            Run it locally{" "}
            <span className="rotate-90">
              <Arrow />
            </span>
          </a>
        </div>
        <div
          aria-hidden="true"
          className="pointer-events-none relative -z-10 mt-7 h-[min(74vw,25rem)] md:absolute md:inset-y-0 md:left-[50%] md:mt-0 md:h-auto md:w-[67%]"
        >
          <div className="absolute top-[72%] left-1/2 w-[144%] -translate-x-1/2 -translate-y-1/2 rotate-[38deg] md:top-1/2 md:w-[118%] md:rotate-0">
            <Image
              native="vector"
              src="/landing/layers.svg"
              alt=""
              width={900}
              height={900}
              loading="eager"
              className="w-full"
            />
            <div className={styles.light} />
          </div>
        </div>
      </div>
    </section>
  )
}
