import { render, screen } from "@testing-library/react"
import { describe, expect, it } from "vitest"

import { Img } from "./Img"

describe("Img", () => {
  it("renders an optimized image with the given sizes", () => {
    render(<Img src="/photo.jpg" alt="Team photo" width={800} height={600} sizes="(min-width: 1024px) 50vw, 92vw" />)

    const image = screen.getByRole("img", { name: "Team photo" })
    expect(image).toHaveAttribute("sizes", "(min-width: 1024px) 50vw, 92vw")
    expect(image.getAttribute("srcset")).toContain("/_next/image")
  })

  it("renders a plain img and records the reason when native is set", () => {
    render(<Img src="blob:preview" alt="Upload preview" native="generated" />)

    const image = screen.getByRole("img", { name: "Upload preview" })
    expect(image).toHaveAttribute("src", "blob:preview")
    expect(image).toHaveAttribute("data-native", "generated")
    expect(image).not.toHaveAttribute("srcset")
  })

  it("has no way to skip the optimizer without a reason", () => {
    // @ts-expect-error `unoptimized` is not a prop; an image that skips the optimizer uses `native`.
    render(<Img src="/photo.jpg" alt="Team photo" width={800} height={600} unoptimized />)
    const spread = { src: "/photo.jpg", alt: "Team photo", width: 800, height: 600, unoptimized: true }
    // @ts-expect-error The same holds when the props arrive through a spread.
    render(<Img {...spread} />)
  })
})
