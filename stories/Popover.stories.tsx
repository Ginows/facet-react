import type { Meta, StoryObj } from '@storybook/react-vite'
import { Popover, Button, Stack, Switch, PopoverClose } from '../src'
import { expect, waitFor, screen } from 'storybook/test'
const meta = {
  title: 'Overlays/Popover',
  component: Popover,
  tags: ['autodocs'],
  parameters: {
    docs: {
      description: {
        component:
          'Use for a small interactive panel. Label its dialog and return focus with Escape or PopoverClose.',
      },
    },
  },
  args: {
    variant: 'glass',
    trigger: <Button>View settings</Button>,
    'aria-label': 'View settings',
    children: (
      <Stack>
        <Switch label="Show labels" defaultChecked />
        <PopoverClose asChild>
          <Button variant="secondary" size="sm">
            Done
          </Button>
        </PopoverClose>
      </Stack>
    ),
  },
} satisfies Meta<typeof Popover>
export default meta
type Story = StoryObj<typeof meta>
export const Playground: Story = {}
export const PlaygroundInteraction: Story = {
  ...Playground,
  tags: ['!dev', '!autodocs', '!manifest'],
  play: async ({ canvas, userEvent }) => {
    const trigger = canvas.getByText('View settings')
    await userEvent.click(trigger)
    await waitFor(() => expect(screen.getByRole('dialog', { name: 'View settings' })).toBeVisible())
    await userEvent.keyboard('{Escape}')
    await waitFor(() => expect(trigger).toHaveFocus())
  },
}

export const Solid: Story = { args: { variant: 'solid' } }
