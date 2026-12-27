import type { Meta, StoryObj } from '@storybook/react-vite'
import { Switch } from '../src'

import { expect } from 'storybook/test'
const meta = {
  title: 'Forms/Switch',
  component: Switch,
  tags: ['autodocs'],
  parameters: {
    docs: {
      description: {
        component:
          'A native checkbox. Use checked and onChange for a controlled value, or defaultChecked for a form. Supply a label or aria-label.',
      },
    },
  },
  args: { variant: 'glass', size: 'md', placement: 'end', label: 'Notify by email' },
} satisfies Meta<typeof Switch>
export default meta
type Story = StoryObj<typeof meta>
export const Playground: Story = {}
export const PlaygroundInteraction: Story = {
  ...Playground,
  tags: ['!dev', '!autodocs', '!manifest'],
  play: async ({ canvas, userEvent }) => {
    const input = canvas.getByRole('switch')
    input.focus()
    await userEvent.keyboard(' ')
    await expect(input).toBeChecked()
    await userEvent.click(canvas.getByText('Notify by email'))
    await expect(input).not.toBeChecked()
  },
}
export const On: Story = { args: { defaultChecked: true } }
export const Disabled: Story = { args: { disabled: true } }

export const Compact: Story = { args: { size: 'sm', placement: 'start', defaultChecked: true } }
export const Solid: Story = { args: { size: 'lg', variant: 'solid', defaultChecked: true } }
