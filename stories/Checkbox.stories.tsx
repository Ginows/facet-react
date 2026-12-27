import type { Meta, StoryObj } from '@storybook/react-vite'
import { Checkbox } from '../src'

import { expect } from 'storybook/test'
const meta = {
  title: 'Forms/Checkbox',
  component: Checkbox,
  tags: ['autodocs'],
  parameters: {
    docs: {
      description: {
        component:
          'A native checkbox. Use checked and onChange for a controlled value, or defaultChecked for a form. Supply a label or aria-label.',
      },
    },
  },
  args: { size: 'md', label: 'Include a copy' },
} satisfies Meta<typeof Checkbox>
export default meta
type Story = StoryObj<typeof meta>
export const Playground: Story = {}
export const PlaygroundInteraction: Story = {
  ...Playground,
  tags: ['!dev', '!autodocs', '!manifest'],
  play: async ({ canvas, userEvent }) => {
    const input = canvas.getByRole('checkbox')
    input.focus()
    await userEvent.keyboard(' ')
    await expect(input).toBeChecked()
    await userEvent.click(canvas.getByText('Include a copy'))
    await expect(input).not.toBeChecked()
  },
}
export const On: Story = { args: { defaultChecked: true } }
export const Disabled: Story = { args: { disabled: true } }

export const Compact: Story = { args: { size: 'sm', defaultChecked: true } }
