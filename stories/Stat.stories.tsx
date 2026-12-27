import type { Meta, StoryObj } from '@storybook/react-vite'
import { Stat } from '../src'

const meta = {
  title: 'Data display/Stat',
  component: Stat,
  tags: ['autodocs'],
  parameters: {
    docs: {
      description: {
        component:
          'Display a value with a label and an optional contextual comparison. Format the value in your app’s locale.',
      },
    },
  },
  args: { label: 'Prints sold', value: '2,491', tone: 'success', detail: 'Up 18% this month' },
} satisfies Meta<typeof Stat>
export default meta
type Story = StoryObj<typeof meta>
export const Playground: Story = {}
