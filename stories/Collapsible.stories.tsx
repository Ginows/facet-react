import type { Meta, StoryObj } from '@storybook/react-vite'
import { Collapsible, Switch } from '../src'
import { expect, waitFor } from 'storybook/test'
const meta = {
  title: 'Surfaces/Collapsible',
  component: Collapsible,
  tags: ['autodocs'],
  parameters: {
    docs: {
      description: {
        component:
          'Hide secondary controls behind a single named button. Set open and onOpenChange to control it.',
      },
    },
  },
  args: { label: 'Advanced settings', children: <Switch label="Include crop marks" /> },
} satisfies Meta<typeof Collapsible>
export default meta
type Story = StoryObj<typeof meta>
export const Playground: Story = {}
export const PlaygroundInteraction: Story = {
  ...Playground,
  tags: ['!dev', '!autodocs', '!manifest'],
  play: async ({ canvas, userEvent }) => {
    const trigger = canvas.getByRole('button')
    await userEvent.click(trigger)
    await expect(canvas.getByRole('switch')).toBeInTheDocument()
    await userEvent.click(trigger)
    await waitFor(() => expect(canvas.queryByRole('switch')).toBeNull())
  },
}
