import type { Meta, StoryObj } from '@storybook/react-vite'
import { Select } from '../src'

import { expect, screen } from 'storybook/test'
const meta = {
  title: 'Forms/Select',
  component: Select,
  tags: ['autodocs'],
  parameters: {
    docs: {
      description: {
        component:
          'Native select with platform keyboard and mobile picker behavior. Pass option or optgroup children.',
      },
    },
  },
  args: {
    label: 'Format',
    children: (
      <>
        <option>SVG</option>
        <option>PNG</option>
        <option>PDF</option>
      </>
    ),
  },
} satisfies Meta<typeof Select>
export default meta
type Story = StoryObj<typeof meta>
export const Playground: Story = {
  play: async ({ canvas, userEvent }) => {
    const s = canvas.getByRole('combobox')
    await userEvent.selectOptions(s, 'PNG')
    await expect(s).toHaveValue('PNG')
  },
}
export const Disabled: Story = { args: { disabled: true } }
