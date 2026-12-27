import type { Meta, StoryObj } from '@storybook/react-vite'
import { PasswordInput } from '../src'
import { expect } from 'storybook/test'
const meta = {
  title: 'Forms/PasswordInput',
  component: PasswordInput,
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
          'A password field with a built-in reveal button. Use autoComplete="new-password" when setting a password.',
      },
    },
  },
  args: { variant: 'outline', size: 'md', label: 'Password', name: 'password' },
} satisfies Meta<typeof PasswordInput>
export default meta
type Story = StoryObj<typeof meta>
export const Playground: Story = {}
export const PlaygroundInteraction: Story = {
  ...Playground,
  tags: ['!dev', '!autodocs', '!manifest'],
  play: async ({ canvas, userEvent }) => {
    const field = canvas.getByLabelText('Password')
    await expect(field).toHaveAttribute('type', 'password')
    await userEvent.click(canvas.getByLabelText('Show password'))
    await expect(field).toHaveAttribute('type', 'text')
    await userEvent.click(canvas.getByLabelText('Hide password'))
    await expect(field).toHaveAttribute('type', 'password')
  },
}

export const Filled: Story = { args: { variant: 'filled', size: 'sm' } }
export const Underline: Story = { args: { variant: 'underline', size: 'lg' } }
