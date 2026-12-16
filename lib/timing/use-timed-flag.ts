import { useCallback, useEffect, useRef, useState } from "react"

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
