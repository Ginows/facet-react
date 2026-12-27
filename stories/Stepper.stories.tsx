import type { Meta, StoryObj } from '@storybook/react-vite'
import { Stepper } from '../src'

const meta = {
  title: 'Navigation/Stepper',
  component: Stepper,
  tags: ['autodocs'],
  parameters: {
    docs: {
      description: {
        component:
          'Pass a zero-based current index. Link to previous steps to support revisiting them. Use vertical layout for narrow columns.',
      },
    },
  },
  args: {
    orientation: 'horizontal',
    current: 1,
    steps: [{ label: 'Files', href: '#files' }, { label: 'Size' }, { label: 'Finish' }],
  },
} satisfies Meta<typeof Stepper>
export default meta
type Story = StoryObj<typeof meta>
export const Playground: Story = {}
export const Vertical: Story = {
  args: {
    orientation: 'vertical',
    steps: [
      { label: 'Contact', description: 'Where can we reach you?' },
      { label: 'Delivery', description: 'Choose a courier' },
      { label: 'Confirm' },
    ],
  },
}
