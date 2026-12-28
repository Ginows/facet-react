import type { Meta, StoryObj } from '@storybook/react-vite'
import { ContextMenu, Button } from '../src'
import { expect, waitFor, screen } from 'storybook/test'
const meta = {
  title: 'Overlays/ContextMenu',
  component: ContextMenu,
  tags: ['autodocs'],
  parameters: {
    docs: {
      description: {
        component:
          'Right-click or long-press a trigger. Keep the same actions available from a visible menu for people without a pointing device.',
      },
    },
  },
  args: {
    variant: 'glass',
    trigger: <Button variant="secondary">Right-click this proof</Button>,
    items: [
      { label: 'Open', shortcut: '↵' },
      { label: 'Duplicate' },
      { label: 'Delete', danger: true },
    ],
  },
} satisfies Meta<typeof ContextMenu>
export default meta
type Story = StoryObj<typeof meta>
export const Playground: Story = {}
export const PlaygroundInteraction: Story = {
  ...Playground,
  tags: ['!dev', '!autodocs', '!manifest'],
  play: async ({ canvas, userEvent }) => {
    await userEvent.pointer({ keys: '[MouseRight]', target: canvas.getByRole('button') })
    await waitFor(() => expect(screen.getByRole('menuitem', { name: 'Duplicate' })).toBeVisible())
    await userEvent.keyboard('{Escape}')
  },
}

export const Solid: Story = { args: { variant: 'solid' } }
