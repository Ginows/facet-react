import type { Meta, StoryObj } from '@storybook/react-vite'
import { TimePicker } from '../src'

const meta = {
  title: 'Forms/TimePicker',
  component: TimePicker,
  tags: ['autodocs'],
  parameters: {
    docs: {
      description: {
        component:
          'Native time entry in the local browser format. Use HH:mm values for minute precision. The step is in seconds.',
      },
    },
  },
  args: {
    variant: 'outline',
    size: 'md',
    label: 'Collection time',
    min: '08:00',
    max: '20:00',
    defaultValue: '12:30',
    step: 900,
    hint: 'Every 15 minutes from 08:00 to 20:00.',
  },
} satisfies Meta<typeof TimePicker>
export default meta
type Story = StoryObj<typeof meta>
export const Playground: Story = {}
export const Disabled: Story = { args: { disabled: true } }

export const Filled: Story = { args: { variant: 'filled', size: 'sm' } }
export const Underline: Story = { args: { variant: 'underline', size: 'lg' } }
