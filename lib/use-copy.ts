import { useState } from "react"
import { useTimedFlag } from "@/lib/timing/use-timed-flag"

export function useCopy() {
  const [copied, showCopied] = useTimedFlag(2000)
  const [state, setState] = useState<"idle" | "pending" | "failed">("idle")

  async function copy(text: string) {
    setState("pending")
    try {
      await navigator.clipboard.writeText(text)
      setState("idle")
      showCopied()
    } catch {
      setState("failed")
    }
  }

  return { copy, status: state === "idle" && copied ? "copied" : state }
}
