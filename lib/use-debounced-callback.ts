import { useCallback, useEffect, useRef } from "react"

/**
 * Returns a function that calls `callback` once calls have stopped for `delayMs`, with the arguments of the
 * last call. Use it to wait until someone pauses typing before acting on the text:
 *
 *   const search = useDebouncedCallback((text: string) => router.replace(`?q=${text}`), 300)
 *
 * While the delay stays the same, the returned function keeps its identity, the call that runs uses the latest `callback`, and a call still
 * waiting when the component unmounts is dropped. To keep a slow render from blocking typing, use
 * `useDeferredValue` instead; it needs no delay.
 */
export function useDebouncedCallback<Args extends unknown[]>(
  callback: (...args: Args) => void,
  delayMs: number
): (...args: Args) => void {
  const latest = useRef(callback)
  const timer = useRef<ReturnType<typeof setTimeout>>(undefined)

  useEffect(() => {
    latest.current = callback
  }, [callback])
  useEffect(() => () => clearTimeout(timer.current), [])

  return useCallback(
    (...args: Args) => {
      clearTimeout(timer.current)
      timer.current = setTimeout(() => latest.current(...args), delayMs)
    },
    [delayMs]
  )
}
