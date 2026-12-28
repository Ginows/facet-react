import type { Meta, StoryObj } from '@storybook/react-vite'
import { Stack, Switch } from '../src'

import { expect } from 'storybook/test'
const meta = {
  title: 'Forms/Switch',
  component: Switch,
  tags: ['autodocs'],
  parameters: {
    docs: {
      description: {
        component:
          'The thumb moves toward the end of the track when on. The filled track is magnified through the thumb. Use checked and onChange for a controlled switch or defaultChecked for a form. Give the switch a stable name with label or aria-label. Try two states together in [Postcard](?path=/story/examples-postcard--coastline&panel=false).',
      },
    },
  },
  args: { variant: 'glass', size: 'md', placement: 'end', label: 'Notify by email' },
} satisfies Meta<typeof Switch>
export default meta
type Story = StoryObj<typeof meta>
export const Playground: Story = {}
export const PlaygroundInteraction: Story = {
  ...Playground,
  tags: ['!dev', '!autodocs', '!manifest'],
  play: async ({ canvas, userEvent }) => {
    const input = canvas.getByRole('switch')
    input.focus()
    await userEvent.keyboard(' ')
    await expect(input).toBeChecked()
    await userEvent.click(canvas.getByText('Notify by email'))
    await expect(input).not.toBeChecked()
  },
}
export const On: Story = { args: { defaultChecked: true } }
export const Preferences: Story = {
  render: ({ variant, placement, size }) => (
    <Stack gap={12}>
      <Switch
        variant={variant}
        placement={placement}
        size={size}
        label="New messages"
        name="messages"
        defaultChecked
      />
      <Switch
        variant={variant}
        placement={placement}
        size={size}
        label="Weekly summary"
        name="summary"
      />
    </Stack>
  ),
}
export const Disabled: Story = { args: { disabled: true } }

export const Compact: Story = { args: { size: 'sm', placement: 'start', defaultChecked: true } }
export const Solid: Story = { args: { size: 'lg', variant: 'solid', defaultChecked: true } }
