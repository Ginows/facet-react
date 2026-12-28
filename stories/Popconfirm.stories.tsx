import type { Meta, StoryObj } from '@storybook/react-vite'
import { Popconfirm, Button } from '../src'
import { expect, screen, fn } from 'storybook/test'
const meta = {
  title: 'Overlays/Popconfirm',
  component: Popconfirm,
  tags: ['autodocs'],
  parameters: {
    docs: {
      description: {
        component:
          'Ask for a lightweight decision next to a trigger. Use AlertDialog for irreversible changes.',
      },
    },
  },
  args: {
    variant: 'glass',
    trigger: <Button variant="secondary">Archive</Button>,
    title: 'Archive this proof?',
    description: 'You can restore this proof from the archive.',
    confirmLabel: 'Move to archive',
    onConfirm: fn(),
  },
} satisfies Meta<typeof Popconfirm>
export default meta
type Story = StoryObj<typeof meta>
export const Playground: Story = {}
export const PlaygroundInteraction: Story = {
  ...Playground,
  tags: ['!dev', '!autodocs', '!manifest'],
  play: async ({ args, canvas, userEvent }) => {
    await userEvent.click(canvas.getByText('Archive'))
    await userEvent.click(await screen.findByText('Move to archive'))
    await expect(args.onConfirm).toHaveBeenCalledTimes(1)
  },
}

export const Solid: Story = { args: { variant: 'solid' } }
