import { act, fireEvent, render, screen, waitFor } from "@testing-library/react"
import { createRef } from "react"
import { expect, it } from "vitest"
import { Button } from "@/components/button"
import { Tooltip } from "@/components/tooltip"

it("describes the focused trigger and dismisses on Escape without moving focus", async () => {
  const ref = createRef<HTMLAnchorElement>()
  render(
    <Tooltip explainer="Go to the home page">
      <Button ref={ref} href="/">
        Home
      </Button>
    </Tooltip>
  )
  const trigger = screen.getByRole("link", { name: "Home" })
  expect(ref.current).toBe(trigger)
  act(() => {
    ref.current?.focus()
  })
  expect(await screen.findByRole("tooltip")).toHaveTextContent("Go to the home page")
  expect(trigger).toHaveAccessibleDescription("Go to the home page")
  fireEvent.keyDown(trigger, { key: "Escape" })
  await waitFor(() => expect(screen.queryByRole("tooltip")).not.toBeInTheDocument())
  expect(trigger).toHaveFocus()
})
