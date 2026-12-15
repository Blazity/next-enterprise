import { act, renderHook } from "@testing-library/react"
import { afterEach, expect, it, vi } from "vitest"

import { useCopy } from "@/lib/use-copy"

afterEach(() => {
  vi.unstubAllGlobals()
  vi.useRealTimers()
})

it("reports clipboard denial, copies the retry text and clears the confirmation", async () => {
  vi.useFakeTimers()
  const writeText = vi.fn().mockRejectedValueOnce(new Error("Denied")).mockResolvedValueOnce(undefined)
  vi.stubGlobal("navigator", { clipboard: { writeText } })
  const { result } = renderHook(() => useCopy())

  await act(() => result.current.copy("First selection"))
  expect(result.current.status).toBe("failed")

  await act(() => result.current.copy("New selection"))
  expect(writeText).toHaveBeenLastCalledWith("New selection")
  expect(result.current.status).toBe("copied")

  act(() => {
    vi.advanceTimersByTime(2000)
  })
  expect(result.current.status).toBe("idle")
})
