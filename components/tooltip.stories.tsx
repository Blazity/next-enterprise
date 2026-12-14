import type { Meta, StoryObj } from "@storybook/nextjs"
import { Button } from "@/components/button"
import { Tooltip } from "@/components/tooltip"

const meta = {
  title: "Tooltip",
  component: Tooltip,
  parameters: { layout: "centered" },
  args: {
    children: (
      <Button href="/notes" size="sm">
        Open notes
      </Button>
    ),
    explainer: "Add, copy and delete notes",
  },
} satisfies Meta<typeof Tooltip>

export default meta
export const OnLink: StoryObj<typeof meta> = {}
