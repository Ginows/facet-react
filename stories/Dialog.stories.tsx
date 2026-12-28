import type { Meta, StoryObj } from '@storybook/react-vite'
import { Dialog } from '../src'
import { Button, DialogClose } from '../src'
import { expect, screen } from 'storybook/test'
const meta = {
  title: 'Overlays/Dialog',
  component: Dialog,
  tags: ['autodocs'],
  parameters: {
    docs: {
      description: {
        component:
          'Use a ref-forwarding trigger. Provide a clear title. Escape closes and restores focus. Use DialogClose with asChild for additional dismiss buttons.',
      },
    },
  },
  args: {
    variant: 'solid',
    size: 'md',
    trigger: <Button>Share</Button>,
    title: 'Share this print',
    description: 'Anyone with the link can view.',
    children: (
      <DialogClose asChild>
        <Button>Done</Button>
      </DialogClose>
    ),
  },
} satisfies Meta<typeof Dialog>
export default meta
type Story = StoryObj<typeof meta>
export const Playground: Story = {}
export const PlaygroundInteraction: Story = {
  ...Playground,
  tags: ['!dev', '!autodocs', '!manifest'],
  play: async ({ canvas, userEvent }) => {
    const trigger = canvas.getByRole('button', { name: 'Share' })
    await userEvent.click(trigger)
    await expect(await screen.findByRole('dialog')).toHaveAccessibleName('Share this print')
    await userEvent.keyboard('{Escape}')
    await expect(trigger).toHaveFocus()
  },
}

export const Wide: Story = { args: { size: 'lg' } }

export const Glass: Story = { args: { variant: 'glass' } }
