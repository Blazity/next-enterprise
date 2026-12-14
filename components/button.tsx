import { cva, type VariantProps } from "class-variance-authority"
import { cn } from "cn"

const button = cva(
  [
    "inline-flex",
    "items-center",
    "justify-center",
    "rounded-full",
    "border",
    "text-center",
    "font-mono",
    "uppercase",
    "tracking-wide",
    "transition-colors",
    "focus-visible:outline-accent focus-visible:outline-2 focus-visible:outline-offset-4",
  ],
  {
    variants: {
      intent: {
        primary: ["border-cta", "bg-cta", "text-neutral-900", "hover:border-white", "hover:bg-white"],
        secondary: ["border-neutral-400", "bg-transparent", "text-white", "hover:border-white", "hover:bg-white/10"],
      },
      size: {
        sm: ["min-w-20", "min-h-10", "text-sm", "py-2", "px-5"],
        lg: ["min-w-32", "min-h-14", "text-base", "py-3", "px-6"],
      },
      underline: { true: ["underline"], false: [] },
    },
    defaultVariants: {
      intent: "primary",
      size: "lg",
    },
  }
)

export interface ButtonProps extends React.ComponentPropsWithRef<"a">, VariantProps<typeof button> {
  href: string
}

export function Button({ className, intent, size, underline, ...props }: ButtonProps) {
  return <a className={cn(button({ intent, size, className, underline }))} {...props} />
}
