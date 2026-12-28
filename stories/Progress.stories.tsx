import type { Meta, StoryObj } from '@storybook/react-vite'
import { Progress } from '../src'

const meta = {
  title: 'Feedback/Progress',
  component: Progress,
  tags: ['autodocs'],
  parameters: {
    docs: {
      description: {
        component:
          'Native progress. The default maximum is 100. Omit value while the total is unknown.',
      },
    },
  },
  args: { variant: 'gradient', size: 'md', tone: 'accent', 'aria-label': 'Upload', value: 65 },
} satisfies Meta<typeof Progress>
export default meta
type Story = StoryObj<typeof meta>
export const Playground: Story = {}
export const Indeterminate: Story = { args: { value: undefined } }

export const Complete: Story = { args: { size: 'lg', value: 100, tone: 'success' } }
export const Slim: Story = { args: { size: 'sm', tone: 'warning' } }

export const Solid: Story = { args: { variant: 'solid' } }
