import type { Meta, StoryObj } from '@storybook/react-vite'
import { SegmentedControl } from '../src'

import { expect, screen } from 'storybook/test'
const meta = {
  title: 'Forms/SegmentedControl',
  component: SegmentedControl,
  tags: ['autodocs'],
  parameters: {
    docs: {
      description: {
        component:
          'A single choice with roving focus. Use stable unique string values. Set defaultValue for an initial selection or value and onValueChange to control it.',
      },
    },
  },
  args: {
    'aria-label': 'Access',
    defaultValue: 'edit',
    options: [
      { label: 'Can edit', value: 'edit' },
      { label: 'Can view', value: 'view' },
    ],
  },
} satisfies Meta<typeof SegmentedControl>
export default meta
type Story = StoryObj<typeof meta>
export const Playground: Story = {
  play: async ({ canvas, userEvent }) => {
    const [a, b] = canvas.getAllByRole('radio')
    await userEvent.click(a)
    await userEvent.keyboard('{ArrowRight}')
    await expect(b).toBeChecked()
  },
}
export const Disabled: Story = { args: { disabled: true } }
export const ThreeOptions: Story = {
  args: {
    options: [
      { value: 'edit', label: 'Edit' },
      { value: 'view', label: 'View' },
      { value: 'post', label: 'Publish', disabled: true },
    ],
  },
}
export const InitiallyEmpty: Story = {
  args: { defaultValue: undefined },
  play: async ({ canvas, userEvent }) => {
    const [first, second] = canvas.getAllByRole('radio')
    await expect(first).not.toBeChecked()
    await userEvent.click(second)
    await expect(second).toBeChecked()
  },
}
