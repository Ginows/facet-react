import type { Meta, StoryObj } from '@storybook/react-vite'
import { Input } from '../src'

import { expect } from 'storybook/test'
const meta = {
  title: 'Forms/Input',
  component: Input,
  tags: ['autodocs'],
  argTypes: {
    size: {
      control: 'inline-radio',
      options: ['sm', 'md', 'lg'],
      table: {
        type: { summary: "'sm' | 'md' | 'lg' | number" },
        defaultValue: { summary: "'md'" },
      },
    },
    variant: {
      control: 'inline-radio',
      options: ['outline', 'filled', 'underline'],
      table: { defaultValue: { summary: "'outline'" } },
    },
    disabled: { control: 'boolean' },
  },
  parameters: {
    docs: {
      description: {
        component:
          'Use a permanent label. A supplied error replaces the hint and is associated with the control. Pass native input attributes and refs through directly.',
      },
    },
  },
  args: {
    variant: 'outline',
    size: 'md',
    label: 'Email address',
    type: 'email',
    placeholder: 'you@example.com',
    hint: 'Used for the invitation only.',
  },
} satisfies Meta<typeof Input>
export default meta
type Story = StoryObj<typeof meta>
export const Playground: Story = {}
export const PlaygroundInteraction: Story = {
  ...Playground,
  tags: ['!dev', '!autodocs', '!manifest'],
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
export const Filled: Story = { args: { variant: 'filled', size: 'lg' } }
export const Underline: Story = { args: { variant: 'underline', size: 'sm' } }
export const NativeSize: Story = {
  args: { size: 28 },
  play: async ({ canvas }) => {
    await expect(canvas.getByRole('textbox')).toHaveAttribute('size', '28')
  },
}
