import type { Meta, StoryObj } from '@storybook/react-vite'
import { Surface } from '../src'

const meta = {
  title: 'Layout/Surface',
  component: Surface,
  tags: ['autodocs'],
  parameters: {
    docs: {
      description: {
        component:
          'Use a flat surround for a toolbar, a raised surface for a group, or floating elevation for a temporary layer.',
      },
    },
  },
  args: { children: 'Pinned to the studio' },
} satisfies Meta<typeof Surface>
export default meta
type Story = StoryObj<typeof meta>
export const Playground: Story = {}
export const Raised: Story = { args: { elevation: 'raised' } }
export const Floating: Story = { args: { elevation: 'floating' } }
