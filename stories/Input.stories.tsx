import type { Meta, StoryObj } from '@storybook/react-vite'
import { Input } from '../src'

import { expect, screen } from 'storybook/test'
const meta = {
  title: 'Forms/Input',
  component: Input,
  tags: ['autodocs'],
  parameters: {
    docs: {
      description: {
        component:
          'Use a permanent label. A supplied error replaces the hint and is associated with the control. Pass native input attributes and refs through directly.',
      },
    },
  },
  args: {
    label: 'Email address',
    type: 'email',
    placeholder: 'you@example.com',
    hint: 'Used for the invitation only.',
  },
} satisfies Meta<typeof Input>
export default meta
type Story = StoryObj<typeof meta>
export const Playground: Story = {
  play: async ({ canvas, userEvent }) => {
    const field = canvas.getByRole('textbox')
    await userEvent.type(field, 'rae@example.com')
    await expect(field).toHaveValue('rae@example.com')
    await expect(field).toHaveAccessibleDescription('Used for the invitation only.')
  },
}
export const Invalid: Story = {
  args: { error: 'Enter a valid email address.', defaultValue: 'rae@' },
}
export const Disabled: Story = { args: { disabled: true } }
