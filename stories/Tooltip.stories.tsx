import type { Meta, StoryObj } from '@storybook/react-vite'
import { Tooltip } from '../src'
import { Button } from '../src'

const meta = {
  title: 'Overlays/Tooltip',
  component: Tooltip,
  tags: ['autodocs'],
  parameters: {
    docs: {
      description: {
        component:
          'Short supplementary information on hover and focus. The trigger must have its own accessible name.',
      },
    },
  },
  args: {
    variant: 'solid',
    trigger: <Button>Archive</Button>,
    children: 'Find this later in History.',
  },
} satisfies Meta<typeof Tooltip>
export default meta
type Story = StoryObj<typeof meta>
export const Playground: Story = {}

export const Glass: Story = { args: { variant: 'glass' } }
