import { useCallback, useEffect, useRef, useState } from "react"

/**
 * A flag that turns itself off `durationMs` after it was last raised, for a short confirmation such as a
 * button that reads "Copied". Raising it again restarts the countdown.
 *
 *   const [copied, showCopied] = useTimedFlag(2000)
 *
 * A message that only has to disappear needs no hook: hide it with a CSS animation.
 */
export function useTimedFlag(durationMs: number): [isRaised: boolean, raise: () => void] {
  const [isRaised, setIsRaised] = useState(false)
  const timer = useRef<ReturnType<typeof setTimeout>>(undefined)

  useEffect(() => () => clearTimeout(timer.current), [])

  const raise = useCallback(() => {
    clearTimeout(timer.current)
    setIsRaised(true)
    timer.current = setTimeout(() => setIsRaised(false), durationMs)
  }, [durationMs])

  return [isRaised, raise]
}
