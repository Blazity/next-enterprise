import { fireEvent, render, screen } from "@testing-library/react"
import { afterEach, expect, it, vi } from "vitest"
import { CopyNoteButton } from "@/features/notes/components/copy-note-button"

afterEach(() => {
  vi.unstubAllGlobals()
})

it("offers manual copy after clipboard denial and confirms a successful retry", async () => {
  const writeText = vi.fn().mockRejectedValueOnce(new Error("Denied")).mockResolvedValueOnce(undefined)
  vi.stubGlobal("navigator", { clipboard: { writeText } })
  render(<CopyNoteButton title="Remember this" />)
  const copy = screen.getByRole("button", { name: 'Copy "Remember this"' })
  fireEvent.click(copy)
  expect(await screen.findByRole("alert")).toHaveTextContent("copy it manually")
  expect(screen.queryByText("Copied")).not.toBeInTheDocument()
  fireEvent.click(copy)
  expect(await screen.findByText("Copied")).toBeInTheDocument()
  expect(screen.getByRole("status")).toHaveTextContent("Note copied")
  expect(writeText).toHaveBeenLastCalledWith("Remember this")
  expect(screen.queryByRole("alert")).not.toBeInTheDocument()
})
