import type { Meta, StoryObj } from '@storybook/react-vite'
import { EmptyState, Button } from '../src'
import { Folder } from 'lucide-react'
const meta = {
  title: 'Feedback/EmptyState',
  component: EmptyState,
  tags: ['autodocs'],
  parameters: {
    docs: {
      description: { component: 'Explain what belongs in a space and offer a first action.' },
    },
  },
  args: {
    title: 'No saved prints',
    description: 'Save a print to find it here.',
    icon: <Folder />,
    children: <Button>Browse prints</Button>,
  },
} satisfies Meta<typeof EmptyState>
export default meta
type Story = StoryObj<typeof meta>
export const Playground: Story = {}
