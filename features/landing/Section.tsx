import { cn } from "cn"

/** A page section: a hairline above, the shared page width and an anchor for the navigation. */
export function Section({ id, className, children }: { id?: string; className?: string; children: React.ReactNode }) {
  return (
    <section id={id} className="scroll-mt-20 border-t border-white/10">
      <div className={cn("mx-auto max-w-7xl px-6 py-20 lg:px-10 lg:py-28", className)}>{children}</div>
    </section>
  )
}

/** The small mono label above a section heading. */
export function Eyebrow({ children }: { children: React.ReactNode }) {
  return <p className="font-mono text-sm tracking-wide text-neutral-400 uppercase">{children}</p>
}

/** A section heading. Wrap the part to emphasise in <em>; it takes the accent colour. */
export function Heading({ className, children }: { className?: string; children: React.ReactNode }) {
  return (
    <h2
      className={cn(
        "font-heading [&_em]:text-accent mt-4 text-4xl leading-tight tracking-tight text-balance lg:text-5xl [&_em]:not-italic",
        className
      )}
    >
      {children}
    </h2>
  )
}
