import type { Meta, StoryObj } from '@storybook/react-vite'
import { AlertDialog, Button } from '../src'
import { expect, waitFor, screen, fn } from 'storybook/test'
const meta = {
  title: 'Overlays/AlertDialog',
  component: AlertDialog,
  tags: ['autodocs'],
  parameters: {
    docs: {
      description: {
        component:
          'Reserve a modal confirmation for actions with serious consequences. Initial focus goes to Cancel. To handle asynchronous confirmation, prevent the default click and control open.',
      },
    },
  },
  args: {
    variant: 'solid',
    trigger: <Button variant="danger">Remove project</Button>,
    title: 'Remove this project?',
    description: 'Team access and all shared links will be removed.',
    danger: true,
    confirmLabel: 'Remove',
    onConfirm: fn(),
  },
} satisfies Meta<typeof AlertDialog>
export default meta
type Story = StoryObj<typeof meta>
export const Playground: Story = {}
export const PlaygroundInteraction: Story = {
  ...Playground,
  tags: ['!dev', '!autodocs', '!manifest'],
  play: async ({ args, canvas, userEvent }) => {
    const trigger = canvas.getByText('Remove project')
    await userEvent.click(trigger)
    const cancel = await screen.findByText('Cancel')
    await waitFor(() => expect(cancel).toHaveFocus())
    await userEvent.keyboard('{Escape}')
    await waitFor(() => expect(trigger).toHaveFocus())
    await expect(args.onConfirm).not.toHaveBeenCalled()
    await userEvent.click(trigger)
    await userEvent.click(await screen.findByText('Remove'))
    await expect(args.onConfirm).toHaveBeenCalledTimes(1)
  },
}

export const Glass: Story = { args: { variant: 'glass' } }
