import type { Meta, StoryObj } from '@storybook/react-vite'
import { Toast } from '../src'
import { Button, ToastProvider, useToast, type ToastProps } from '../src'
import { useState } from 'react'
import { screen, expect, waitFor } from 'storybook/test'

const meta = {
  render: (args) => <Example {...args} />,
  title: 'Feedback/Toast',
  component: Toast,
  tags: ['autodocs'],
  parameters: {
    docs: {
      description: {
        component:
          'Mount one ToastProvider per notification area. Set open from an event and handle onOpenChange to allow dismissal.',
      },
    },
  },
  args: { variant: 'glass', title: 'Print saved', children: 'Added to your collection.' },
} satisfies Meta<typeof Toast>
export default meta
type Story = StoryObj<typeof meta>
export const Playground: Story = {}
export const Dismissible: Story = {
  tags: ['!dev', '!autodocs', '!manifest'],
  play: async ({ canvas, userEvent }) => {
    await userEvent.click(canvas.getByText('Save print'))
    await userEvent.click(await screen.findByLabelText('Dismiss'))
  },
}
function Example(args: ToastProps) {
  const [open, setOpen] = useState(false)
  return (
    <ToastProvider>
      <Button onClick={() => setOpen(true)}>Save print</Button>
      <Toast {...args} open={open} onOpenChange={setOpen} />
    </ToastProvider>
  )
}

function SaveButton() {
  const notify = useToast()
  return (
    <Button onClick={() => notify({ title: 'Edition saved', description: 'Available offline.' })}>
      Save edition
    </Button>
  )
}
export const FromAnEvent: Story = {
  render: () => (
    <ToastProvider>
      <SaveButton />
    </ToastProvider>
  ),
}
export const FromAnEventInteraction: Story = {
  ...FromAnEvent,
  tags: ['!dev', '!autodocs', '!manifest'],
  play: async ({ canvas, userEvent }) => {
    await userEvent.click(canvas.getByText('Save edition'))
    await waitFor(() => expect(screen.getByText('Edition saved')).toBeVisible())
    await userEvent.click(screen.getByLabelText('Dismiss'))
    await waitFor(() => expect(screen.queryByText('Edition saved')).toBeNull())
  },
}

export const Solid: Story = { args: { variant: 'solid' } }
