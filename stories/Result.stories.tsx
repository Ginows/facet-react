import type { Meta, StoryObj } from '@storybook/react-vite'
import { Result } from '../src'

const meta = {
  title: 'Feedback/Result',
  component: Result,
  tags: ['autodocs'],
  parameters: {
    docs: {
      description: {
        component:
          'Conclude a workflow with a clear outcome. A danger result is announced as an alert.',
      },
    },
  },
  args: {
    tone: 'success',
    title: 'Edition published',
    description: 'Everyone on the team can view it now.',
  },
} satisfies Meta<typeof Result>
export default meta
type Story = StoryObj<typeof meta>
export const Playground: Story = {}
export const Failed: Story = {
  args: {
    tone: 'danger',
    title: 'Upload interrupted',
    description: 'Check your connection, then try again.',
  },
}
