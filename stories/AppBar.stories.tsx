import { onPrint } from './onPrint'
import type { Meta, StoryObj } from '@storybook/react-vite'
import { AppBar, Button } from '../src'

const meta = {
  title: 'Layout/AppBar',
  component: AppBar,
  tags: ['autodocs'],
  parameters: {
    wide: true,
    docs: {
      description: {
        component:
          'Place the product identity first. Actions wrap and stay at the inline end. Set sticky for a scrolling page.',
      },
    },
  },
  args: {
    variant: 'solid',
    children: <strong>Print studio</strong>,
    actions: (
      <>
        <Button variant="secondary" size="sm">
          Help
        </Button>
        <Button size="sm">Add file</Button>
      </>
    ),
  },
} satisfies Meta<typeof AppBar>
export default meta
type Story = StoryObj<typeof meta>
export const Playground: Story = {}

export const Glass: Story = { decorators: [onPrint(1, 'start')], args: { variant: 'glass' } }
