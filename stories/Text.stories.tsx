import type { Meta, StoryObj } from '@storybook/react-vite'
import { Text } from '../src'

const meta = {
  title: 'Typography/Text',
  component: Text,
  tags: ['autodocs'],
  parameters: {
    docs: {
      description: {
        component:
          'Inline text by default. Choose a paragraph with as, or truncate a line inside a width-constrained parent.',
      },
    },
  },
  args: { size: 'md', tone: 'neutral', children: 'The proofs are ready for a second look.' },
} satisfies Meta<typeof Text>
export default meta
type Story = StoryObj<typeof meta>
export const Playground: Story = {}
export const Muted: Story = { args: { size: 'sm', tone: 'muted' } }
export const Truncated: Story = { args: { style: { maxWidth: 180 }, truncate: true } }
