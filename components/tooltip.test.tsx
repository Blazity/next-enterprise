import { act, fireEvent, render, screen, waitFor } from "@testing-library/react"
import { createRef } from "react"
import { expect, it } from "vitest"
import { Button } from "@/components/button"
import { Tooltip } from "@/components/tooltip"

it("describes the focused trigger and dismisses on Escape without moving focus", async () => {
  const ref = createRef<HTMLAnchorElement>()
  render(
    <Tooltip explainer="Manage your notes">
      <Button ref={ref} href="/notes">
        Open
      </Button>
    </Tooltip>
  )
  const trigger = screen.getByRole("link", { name: "Open" })
  expect(ref.current).toBe(trigger)
  act(() => {
    ref.current?.focus()
  })
  expect(await screen.findByRole("tooltip")).toHaveTextContent("Manage your notes")
  expect(trigger).toHaveAccessibleDescription("Manage your notes")
  fireEvent.keyDown(trigger, { key: "Escape" })
  await waitFor(() => expect(screen.queryByRole("tooltip")).not.toBeInTheDocument())
  expect(trigger).toHaveFocus()
})
