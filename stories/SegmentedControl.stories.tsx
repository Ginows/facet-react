import type { Meta, StoryObj } from '@storybook/react-vite'
import { SegmentedControl } from '../src'

import { expect, waitFor } from 'storybook/test'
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
    variant: 'glass',
    size: 'md',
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
export const Playground: Story = {}
export const PlaygroundInteraction: Story = {
  ...Playground,
  tags: ['!dev', '!autodocs', '!manifest'],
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
export const InitiallyEmpty: Story = { args: { defaultValue: undefined } }
export const InitiallyEmptyInteraction: Story = {
  ...InitiallyEmpty,
  tags: ['!dev', '!autodocs', '!manifest'],
  play: async ({ canvas, userEvent }) => {
    const [first, second] = canvas.getAllByRole('radio')
    await expect(first).not.toBeChecked()
    await userEvent.click(second)
    await expect(second).toBeChecked()
  },
}

export const Solid: Story = { args: { variant: 'solid', size: 'sm' } }
export const Large: Story = { args: { size: 'lg' } }
export const CompactIcons: Story = {
  args: {
    size: 'sm',
    options: [
      { label: <span aria-hidden>▧</span>, 'aria-label': 'Grid', value: 'edit' },
      { label: <span aria-hidden>☰</span>, 'aria-label': 'List', value: 'view' },
    ],
    style: { width: 88 },
  },
}
export const CompactIconsInteraction: Story = {
  ...CompactIcons,
  tags: ['!dev', '!autodocs', '!manifest'],
  play: async ({ canvas, userEvent }) => {
    const next = canvas.getByRole('radio', { name: 'List' })
    const reflection = next.parentElement!.querySelector('.fc-reflection')!
    await expect(Number(getComputedStyle(reflection).zIndex)).toBeLessThan(
      Number(getComputedStyle(next).zIndex),
    )
    await userEvent.click(next)
    await expect(next).toBeChecked()
    await Promise.all(reflection.getAnimations().map((anim) => anim.finished))
    await waitFor(() => expect(reflection).not.toHaveAttribute('data-moving'))
    await expect(Number(getComputedStyle(reflection).zIndex)).toBeLessThan(
      Number(getComputedStyle(next).zIndex),
    )
  },
}
