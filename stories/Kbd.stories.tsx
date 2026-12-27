import type { Meta, StoryObj } from '@storybook/react-vite'
import { Kbd } from '../src'

const meta = {
  title: 'Typography/Kbd',
  component: Kbd,
  tags: ['autodocs'],
  parameters: {
    docs: {
      description: { component: 'Describe a literal key or the key sequence for an action.' },
    },
  },
  args: { children: '⌘ K' },
} satisfies Meta<typeof Kbd>
export default meta
type Story = StoryObj<typeof meta>
export const Playground: Story = {}
