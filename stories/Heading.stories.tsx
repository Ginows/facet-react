import type { Meta, StoryObj } from '@storybook/react-vite'
import { Heading } from '../src'

const meta = {
  title: 'Typography/Heading',
  component: Heading,
  tags: ['autodocs'],
  parameters: {
    docs: {
      description: {
        component:
          'Select the semantic heading level independently of its visual size. Uses the heading font supplied to Theme.',
      },
    },
  },
  args: { level: 2, size: 'lg', children: 'Early impressions' },
} satisfies Meta<typeof Heading>
export default meta
type Story = StoryObj<typeof meta>
export const Playground: Story = {}
