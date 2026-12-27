import type { Meta, StoryObj } from '@storybook/react-vite'
import { IconButton } from '../src'
import { Plus } from 'lucide-react'

const meta = {
  title: 'Actions/IconButton',
  component: IconButton,
  tags: ['autodocs'],
  parameters: {
    docs: {
      description: {
        component: 'A square action. Give it a short accessible name that describes the action.',
      },
    },
  },
  args: { size: 'md', 'aria-label': 'Add track', children: <Plus size={18} />, variant: 'primary' },
} satisfies Meta<typeof IconButton>
export default meta
type Story = StoryObj<typeof meta>
export const Playground: Story = {}
export const Quiet: Story = { args: { variant: 'ghost' } }

export const Solid: Story = { args: { variant: 'solid', size: 'lg' } }
