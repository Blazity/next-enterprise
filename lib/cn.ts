import { twMerge } from "tailwind-merge"

/**
 * Joins class names and resolves conflicting Tailwind classes, so the last one wins:
 * `cn("p-2 text-sm", isLarge && "p-4")` gives `"text-sm p-4"` when `isLarge` is true.
 * Use it for every className built from more than one string.
 */
export function cn(...classes: Parameters<typeof twMerge>): string {
  return twMerge(...classes)
}
