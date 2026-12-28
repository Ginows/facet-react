import type { Meta, StoryObj } from '@storybook/react-vite'
import { Drawer, Button, Stack, Checkbox, DialogClose } from '../src'
import { expect, waitFor, screen } from 'storybook/test'
const meta = {
  title: 'Overlays/Drawer',
  component: Drawer,
  tags: ['autodocs'],
  parameters: {
    docs: {
      description: {
        component:
          'Use a side panel for a secondary workflow. Supply a single trigger, a title and body content. DialogClose and Escape both restore focus to the trigger.',
      },
    },
  },
  args: {
    variant: 'solid',
    size: 'md',
    side: 'right',
    trigger: <Button>Filters</Button>,
    title: 'Filter editions',
    description: 'Choose which prints should appear.',
    children: (
      <Stack>
        <Checkbox label="In stock" />
        <Checkbox label="Limited edition" />
        <DialogClose asChild>
          <Button>Apply</Button>
        </DialogClose>
      </Stack>
    ),
  },
} satisfies Meta<typeof Drawer>
export default meta
type Story = StoryObj<typeof meta>
export const Playground: Story = {}
export const PlaygroundInteraction: Story = {
  ...Playground,
  tags: ['!dev', '!autodocs', '!manifest'],
  play: async ({ canvas, userEvent }) => {
    const trigger = canvas.getByText('Filters')
    await userEvent.click(trigger)
    const panel = await screen.findByRole('dialog', { name: 'Filter editions' })
    await waitFor(() => expect(panel).toBeVisible())
    await userEvent.click(screen.getByText('Apply'))
    await waitFor(() => expect(trigger).toHaveFocus())
  },
}
export const Bottom: Story = { args: { side: 'bottom' } }

export const CompactLeft: Story = { args: { side: 'left', size: 'sm' } }

export const Glass: Story = { args: { variant: 'glass' } }
