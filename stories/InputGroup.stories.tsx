import type { Meta, StoryObj } from '@storybook/react-vite'
import { InputGroup } from '../src'

const meta = {
  title: 'Forms/InputGroup',
  component: InputGroup,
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
          'Keep prefixes, suffixes and adjacent actions outside the editable value. Props and the ref target the input.',
      },
    },
  },
  args: {
    variant: 'outline',
    size: 'md',
    label: 'Project URL',
    start: 'studio.app/',
    defaultValue: 'lagoon',
  },
} satisfies Meta<typeof InputGroup>
export default meta
type Story = StoryObj<typeof meta>
export const Playground: Story = {}
export const Units: Story = {
  args: { start: undefined, label: 'Width', defaultValue: '240', end: 'mm', inputMode: 'numeric' },
}

export const Filled: Story = { args: { variant: 'filled', size: 'sm' } }
export const Underline: Story = { args: { variant: 'underline', size: 'lg' } }
