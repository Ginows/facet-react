import type { Meta, StoryObj } from '@storybook/react-vite'
import { Spinner } from '../src'

const meta = {
  title: 'Feedback/Spinner',
  component: Spinner,
  tags: ['autodocs'],
  parameters: {
    docs: {
      description: {
        component:
          'Indicates an activity of unknown length. Provide an accessible label or hide it when visible text explains the task.',
      },
    },
  },
  args: { 'aria-label': 'Loading artwork' },
} satisfies Meta<typeof Spinner>
export default meta
type Story = StoryObj<typeof meta>
export const Playground: Story = {}
