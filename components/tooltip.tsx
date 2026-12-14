"use client"

import { Tooltip as Primitive } from "@base-ui/react/tooltip"
import { type ReactElement, type ReactNode, useId } from "react"

export type TooltipProps = {
  children: ReactElement
  explainer: ReactNode
  side?: "top" | "right" | "bottom" | "left"
}

export function Tooltip({ children, explainer, side = "top" }: TooltipProps) {
  const id = useId()
  return (
    <Primitive.Root>
      <Primitive.Trigger aria-describedby={id} render={children} delay={250} />
      <Primitive.Portal>
        <Primitive.Positioner side={side} sideOffset={8} className="z-50">
          <Primitive.Popup
            role="tooltip"
            id={id}
            className="max-w-64 rounded-lg bg-neutral-900 px-3 py-2 text-sm text-white shadow-lg transition-opacity data-ending-style:opacity-0 data-starting-style:opacity-0 motion-reduce:transition-none"
          >
            {explainer}
          </Primitive.Popup>
        </Primitive.Positioner>
      </Primitive.Portal>
    </Primitive.Root>
  )
}
