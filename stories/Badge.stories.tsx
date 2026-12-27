import type { Meta, StoryObj } from '@storybook/react-vite'
import { Badge } from '../src'

const meta = {
  title: 'Surfaces/Badge',
  component: Badge,
  tags: ['autodocs'],
  parameters: {
    docs: {
      description: {
        component:
          'Short status labels. Include a text cue so color never carries the whole meaning.',
      },
    },
  },
  args: { variant: 'soft', tone: 'accent', children: 'Draft' },
} satisfies Meta<typeof Badge>
export default meta
type Story = StoryObj<typeof meta>
export const Playground: Story = {}
export const Ready: Story = { args: { tone: 'success', children: 'Ready' } }
export const Pending: Story = { args: { tone: 'warning', children: 'Review' } }
export const Failed: Story = { args: { tone: 'danger', children: 'Failed' } }

export const Outline: Story = { args: { variant: 'outline' } }
export const Solid: Story = { args: { variant: 'solid', tone: 'accent' } }
