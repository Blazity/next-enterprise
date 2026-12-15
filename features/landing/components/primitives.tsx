import { cn } from "cn"

export const CONTAINER = "mx-auto max-w-7xl px-5 sm:px-8 lg:px-10"

export function Arrow({ diagonal = false }: { diagonal?: boolean }) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 20 20"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.6"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={cn("size-[1.1em] shrink-0", diagonal && "-rotate-45")}
    >
      <path d="M3 10h14m-6-6 6 6-6 6" />
    </svg>
  )
}

export function StartLink({ href, children }: { href: string; children: React.ReactNode }) {
  return (
    <a
      className="bg-cta inline-flex min-h-12 items-center justify-center gap-3 rounded-full px-5 text-sm font-medium tracking-tight text-neutral-950 transition-colors hover:bg-white sm:min-h-14 sm:gap-4 sm:px-7 sm:text-base"
      href={href}
    >
      {children}
      <Arrow />
    </a>
  )
}

export function TextLink({ href, children }: { href: string; children: React.ReactNode }) {
  return (
    <a
      href={href}
      className="text-cta inline-flex min-h-11 items-center gap-2 text-[0.9375rem] font-medium tracking-tight transition-colors hover:text-white"
    >
      {children}
      <Arrow diagonal />
    </a>
  )
}

/** The heading of a part of the page. */
export function SectionTitle({ id, children }: { id: string; children: React.ReactNode }) {
  return (
    <h2
      id={id}
      className="font-heading text-4xl leading-[1.05] font-medium tracking-[-0.045em] text-balance sm:text-5xl lg:text-[3.5rem]"
    >
      {children}
    </h2>
  )
}

/** The heading of one convention. */
export function RuleTitle({ id, children }: { id?: string; children: React.ReactNode }) {
  return (
    <h3 id={id} className="font-heading text-2xl leading-tight font-medium tracking-[-0.03em] text-balance">
      {children}
    </h3>
  )
}

export function Chip({ children }: { children: React.ReactNode }) {
  return (
    <code className="rounded-[5px] border border-white/10 bg-white/5 px-1.5 py-0.5 text-[0.8125em] whitespace-nowrap text-neutral-100">
      {children}
    </code>
  )
}

/** A faint dot grid behind a diagram. */
export function Dots({ className }: { className?: string }) {
  return (
    <div
      aria-hidden="true"
      className={cn(
        "pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(circle,var(--color-neutral-700)_1px,transparent_1px)] bg-size-[20px_20px] opacity-40",
        className
      )}
    />
  )
}

export function Check({ className }: { className?: string }) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 16 16"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={cn("size-4 shrink-0", className)}
    >
      <path d="m3 8.5 3.2 3L13 4.5" />
    </svg>
  )
}
