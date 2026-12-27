import type { Meta, StoryObj } from '@storybook/react-vite'
import { ButtonGroup, Button } from '../src'

const meta = {
  title: 'Actions/ButtonGroup',
  component: ButtonGroup,
  tags: ['autodocs'],
  parameters: {
    docs: {
      description: {
        component:
          'Group actions that act on the same thing. Use ToggleGroup for choices that stay pressed.',
      },
    },
  },
  args: {
    orientation: 'horizontal',
    'aria-label': 'History',
    children: (
      <>
        <Button size="sm" variant="secondary">
          Undo
        </Button>
        <Button size="sm" variant="secondary">
          Redo
        </Button>
      </>
    ),
  },
} satisfies Meta<typeof ButtonGroup>
export default meta
type Story = StoryObj<typeof meta>
export const Playground: Story = {}
export const Vertical: Story = { args: { orientation: 'vertical' } }
