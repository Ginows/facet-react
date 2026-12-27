import type { Meta, StoryObj } from '@storybook/react-vite'
import { FloatingActionButton, Card } from '../src'
import { Plus } from 'lucide-react'
const meta = {
  title: 'Actions/FloatingActionButton',
  component: FloatingActionButton,
  tags: ['autodocs'],
  parameters: {
    docs: {
      description: {
        component:
          'Keep one frequent action in reach. Use local placement inside a positioned panel. A solid surface keeps the action readable over changing content.',
      },
    },
  },
  args: {
    variant: 'solid',
    size: 'lg',
    'aria-label': 'Create a project',
    placement: 'local',
    children: <Plus />,
  },
} satisfies Meta<typeof FloatingActionButton>
export default meta
type Story = StoryObj<typeof meta>
export const Playground: Story = {
  render: (args) => (
    <Card style={{ height: 210, position: 'relative' }}>
      Projects
      <FloatingActionButton {...args} />
    </Card>
  ),
}

export const Glass: Story = { args: { variant: 'glass' } }
