import { act, renderHook } from "@testing-library/react"
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest"

import { useTimedFlag } from "@/lib/timing/use-timed-flag"

describe("useTimedFlag", () => {
  beforeEach(() => vi.useFakeTimers())
  afterEach(() => vi.useRealTimers())

  it("turns off after the duration, counted from the last raise", () => {
    const { result } = renderHook(() => useTimedFlag(2000))
    expect(result.current[0]).toBe(false)

    act(() => result.current[1]())
    act(() => {
      vi.advanceTimersByTime(1500)
    })
    act(() => result.current[1]())
    act(() => {
      vi.advanceTimersByTime(1500)
    })
    expect(result.current[0]).toBe(true)

    act(() => {
      vi.advanceTimersByTime(500)
    })
    expect(result.current[0]).toBe(false)
  })
})
