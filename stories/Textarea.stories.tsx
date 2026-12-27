import type { Meta, StoryObj } from '@storybook/react-vite'
import { Textarea } from '../src'

const meta = {
  title: 'Forms/Textarea',
  component: Textarea,
  tags: ['autodocs'],
  parameters: {
    docs: {
      description: {
        component:
          'Use for multi-line content. Set rows for its initial height and maxLength for an input limit.',
      },
    },
  },
  args: {
    variant: 'outline',
    size: 'md',
    label: 'Message',
    placeholder: 'Add a personal note',
    rows: 3,
  },
} satisfies Meta<typeof Textarea>
export default meta
type Story = StoryObj<typeof meta>
export const Playground: Story = {}
export const WithLimit: Story = { args: { maxLength: 120, hint: 'Up to 120 characters.' } }

export const Filled: Story = { args: { variant: 'filled', size: 'sm' } }
export const Underline: Story = { args: { variant: 'underline', size: 'lg' } }
