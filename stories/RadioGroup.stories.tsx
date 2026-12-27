import type { Meta, StoryObj } from '@storybook/react-vite'
import { RadioGroup } from '../src'

import { expect } from 'storybook/test'
const meta = {
  title: 'Forms/RadioGroup',
  component: RadioGroup,
  tags: ['autodocs'],
  argTypes: { orientation: { options: ['vertical', 'horizontal'], control: 'inline-radio' } },
  parameters: {
    docs: {
      description: {
        component:
          'A single choice with roving focus. Use stable unique string values. Set defaultValue for an initial selection or value and onValueChange to control it.',
      },
    },
  },
  args: {
    variant: 'standard',
    size: 'md',
    'aria-label': 'Access',
    defaultValue: 'edit',
    options: [
      { label: 'Can edit', value: 'edit' },
      { label: 'Can view', value: 'view' },
    ],
  },
} satisfies Meta<typeof RadioGroup>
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

export const Cards: Story = { args: { variant: 'cards', orientation: 'horizontal' } }
