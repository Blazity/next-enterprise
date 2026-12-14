import { render, screen } from "@testing-library/react"
import { createRef } from "react"
import { expect, it } from "vitest"
import { Button } from "@/components/button"

it("links to its destination and lets the caller move focus to the link", () => {
  const ref = createRef<HTMLAnchorElement>()
  render(
    <Button ref={ref} href="/notes">
      View notes
    </Button>
  )
  const link = screen.getByRole("link", { name: "View notes" })
  expect(link).toHaveAttribute("href", "/notes")
  ref.current?.focus()
  expect(link).toHaveFocus()
})
