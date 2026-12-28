import type { Meta, StoryObj } from '@storybook/react-vite'
import { Command, Button, Kbd } from '../src'
import { expect, waitFor, screen, fn } from 'storybook/test'
import { Plus } from 'lucide-react'
const meta = {
  title: 'Overlays/Command',
  component: Command,
  tags: ['autodocs'],
  parameters: {
    docs: {
      description: {
        component:
          'A searchable action dialog. Each item needs a unique label or value. Control open to connect a keyboard shortcut in the host app.',
      },
    },
  },
  args: {
    variant: 'solid',
    size: 'md',
    title: 'Quick actions',
    trigger: (
      <Button>
        Open commands<Kbd>⌘ K</Kbd>
      </Button>
    ),
    items: [
      { label: 'Create project', icon: <Plus size={16} />, onSelect: fn() },
      { label: 'Find a print', keywords: ['browse', 'library'], onSelect: fn() },
      { label: 'Preferences', onSelect: fn(), disabled: true },
    ],
  },
} satisfies Meta<typeof Command>
export default meta
type Story = StoryObj<typeof meta>
export const Playground: Story = {}
export const PlaygroundInteraction: Story = {
  ...Playground,
  tags: ['!dev', '!autodocs', '!manifest'],
  play: async ({ args, canvas, userEvent }) => {
    const button = canvas.getByRole('button')
    await userEvent.click(button)
    const field = await screen.findByRole('combobox')
    await userEvent.type(field, 'library')
    await waitFor(() => expect(screen.queryByText('Create project')).toBeNull())
    await userEvent.keyboard('{Enter}')
    await expect(args.items[1].onSelect).toHaveBeenCalledTimes(1)
    await waitFor(() => expect(button).toHaveFocus())
  },
}

export const Glass: Story = { args: { variant: 'glass' } }
