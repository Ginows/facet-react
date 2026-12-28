import type { Meta, StoryObj } from '@storybook/react-vite'
import { Menubar } from '../src'
import { expect, waitFor, screen } from 'storybook/test'
const meta = {
  title: 'Navigation/Menubar',
  component: Menubar,
  tags: ['autodocs'],
  parameters: {
    docs: {
      description: {
        component:
          'Create a desktop-style command strip. Arrows move between menu triggers and commands. Shortcut text is presentational. Bind shortcuts in the app.',
      },
    },
  },
  args: {
    variant: 'glass',
    'aria-label': 'Document actions',
    menus: [
      {
        label: 'File',
        items: [
          { label: 'New', shortcut: '⌘ N' },
          { label: 'Print', shortcut: '⌘ P' },
        ],
      },
      { label: 'Edit', items: [{ label: 'Cut' }, { label: 'Paste', disabled: true }] },
    ],
  },
} satisfies Meta<typeof Menubar>
export default meta
type Story = StoryObj<typeof meta>
export const Playground: Story = {}
export const PlaygroundInteraction: Story = {
  ...Playground,
  tags: ['!dev', '!autodocs', '!manifest'],
  play: async ({ canvas, userEvent }) => {
    const trigger = canvas.getByText('File')
    trigger.focus()
    await userEvent.keyboard('{ArrowDown}')
    await waitFor(() => expect(screen.getByText('New')).toBeVisible())
    await userEvent.keyboard('{ArrowRight}')
    await waitFor(() => expect(screen.getByText('Cut')).toBeVisible())
    await userEvent.keyboard('{Escape}')
  },
}

export const Solid: Story = { args: { variant: 'solid' } }
