import type { Meta, StoryObj } from '@storybook/react-vite'
import { Timeline } from '../src'

const meta = {
  title: 'Data display/Timeline',
  component: Timeline,
  tags: ['autodocs'],
  parameters: {
    docs: {
      description: {
        component:
          'An ordered record of events. Include a time element when you have a machine-readable timestamp.',
      },
    },
  },
  args: {
    items: [
      {
        label: 'Proof approved',
        time: '10:15',
        tone: 'success',
        detail: 'The team signed off on edition three.',
      },
      { label: 'New edition uploaded', time: '09:40' },
      { label: 'Studio created', time: 'Yesterday', tone: 'neutral' },
    ],
  },
} satisfies Meta<typeof Timeline>
export default meta
type Story = StoryObj<typeof meta>
export const Playground: Story = {}
