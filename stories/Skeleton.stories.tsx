import type { Meta, StoryObj } from '@storybook/react-vite'
import { Skeleton } from '../src'

const meta = {
  title: 'Feedback/Skeleton',
  component: Skeleton,
  tags: ['autodocs'],
  parameters: {
    docs: {
      description: {
        component:
          'Match the final layout to prevent content shifts. Give one placeholder a loading label. Motion stops after two cycles.',
      },
    },
  },
  args: { label: 'Loading project', height: 21, width: '75%' },
} satisfies Meta<typeof Skeleton>
export default meta
type Story = StoryObj<typeof meta>
export const Playground: Story = {}
export const Avatar: Story = { args: { circle: true, height: 44 } }
