import type { Meta, StoryObj } from '@storybook/react-vite'
import { DropdownMenu } from '../src'
import { Button } from '../src'
import { expect, screen, waitFor } from 'storybook/test'
const meta = {
  title: 'Overlays/DropdownMenu',
  component: DropdownMenu,
  tags: ['autodocs'],
  parameters: {
    docs: {
      description: {
        component:
          'Use for actions. Provide an onSelect handler for each action. Arrow keys move focus and Escape dismisses.',
      },
    },
  },
  args: {
    variant: 'glass',
    trigger: <Button>File actions</Button>,
    items: [
      { label: 'Duplicate' },
      { label: 'Rename', disabled: true },
      { label: 'Delete', danger: true },
    ],
  },
} satisfies Meta<typeof DropdownMenu>
export default meta
type Story = StoryObj<typeof meta>
export const Playground: Story = {}
export const PlaygroundInteraction: Story = {
  ...Playground,
  tags: ['!dev', '!autodocs', '!manifest'],
  play: async ({ canvas, userEvent }) => {
    await userEvent.click(canvas.getByRole('button'))
    await waitFor(() => expect(screen.getByRole('menu')).toBeVisible())
    await userEvent.keyboard('{Escape}')
  },
}

export const Solid: Story = { args: { variant: 'solid' } }
