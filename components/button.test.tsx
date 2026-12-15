import { render, screen } from "@testing-library/react"
import { createRef } from "react"
import { expect, it } from "vitest"
import { Button } from "@/components/button"

it("links to its destination and lets the caller move focus to the link", () => {
  const ref = createRef<HTMLAnchorElement>()
  render(
    <Button ref={ref} href="/">
      Back to home
    </Button>
  )
  const link = screen.getByRole("link", { name: "Back to home" })
  expect(link).toHaveAttribute("href", "/")
  ref.current?.focus()
  expect(link).toHaveFocus()
})
