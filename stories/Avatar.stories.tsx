import type { Meta, StoryObj } from '@storybook/react-vite'
import { Avatar } from '../src'

const meta = {
  title: 'Surfaces/Avatar',
  component: Avatar,
  tags: ['autodocs'],
  parameters: {
    docs: {
      description: {
        component:
          'Shows initials until an optional image covers them. Use aria-hidden if the same name is visible nearby.',
      },
    },
  },
  args: { shape: 'rounded', name: 'Jae Han', size: 'md' },
} satisfies Meta<typeof Avatar>
export default meta
type Story = StoryObj<typeof meta>
export const Playground: Story = {}
export const Large: Story = { args: { size: 'lg' } }

export const Circle: Story = { args: { shape: 'circle' } }
export const Square: Story = { args: { shape: 'square' } }
