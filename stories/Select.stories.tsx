import type { Meta, StoryObj } from '@storybook/react-vite'
import { Select } from '../src'

import { expect } from 'storybook/test'
const meta = {
  title: 'Forms/Select',
  component: Select,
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
          'Native select with platform keyboard and mobile picker behavior. Pass option or optgroup children.',
      },
    },
  },
  args: {
    variant: 'outline',
    size: 'md',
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
export const Playground: Story = {}
export const PlaygroundInteraction: Story = {
  ...Playground,
  tags: ['!dev', '!autodocs', '!manifest'],
  play: async ({ canvas, userEvent }) => {
    const s = canvas.getByRole('combobox')
    await userEvent.selectOptions(s, 'PNG')
    await expect(s).toHaveValue('PNG')
  },
}
export const Disabled: Story = { args: { disabled: true } }

export const NativeList: Story = { args: { size: 3 } }
export const Filled: Story = { args: { variant: 'filled', size: 'lg' } }
