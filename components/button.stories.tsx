import type { Meta, StoryObj } from "@storybook/nextjs"
import { Button } from "@/components/button"

const meta: Meta<typeof Button> = {
  title: "Button",
  decorators: [
    (Story) => (
      <div className="bg-neutral-900 p-8">
        <Story />
      </div>
    ),
  ],
  component: Button,
  args: {
    intent: "primary",
    underline: false,
    children: "View notes",
    href: "/notes",
    size: "lg",
  },
  argTypes: {
    intent: {
      options: ["primary", "secondary"],
      control: { type: "select" },
    },
    size: {
      options: ["sm", "lg"],
      control: { type: "select" },
    },
  },
}

type Story = StoryObj<typeof Button>

export const Default: Story = {
  render: (args) => <Button {...args} />,
}

export const Secondary: Story = { args: { intent: "secondary", size: "sm" } }

export default meta
