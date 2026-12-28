import type { Meta, StoryObj } from '@storybook/react-vite'
import { HoverCard, Link, Flex, Avatar, Text } from '../src'
import { expect, waitFor, screen } from 'storybook/test'
const meta = {
  title: 'Overlays/HoverCard',
  component: HoverCard,
  tags: ['autodocs'],
  parameters: {
    docs: {
      description: {
        component:
          'Preview supplementary information for a link. Keep essential information and actions reachable through the link itself. Use Popover for interactive content.',
      },
    },
  },
  args: {
    variant: 'glass',
    trigger: <Link href="#mira">Mira Park</Link>,
    children: (
      <Flex>
        <Avatar name="Mira Park" />
        <div>
          <strong>Mira Park</strong>
          <Text as="p" tone="muted" size="sm">
            Art director · Copenhagen
          </Text>
        </div>
      </Flex>
    ),
  },
} satisfies Meta<typeof HoverCard>
export default meta
type Story = StoryObj<typeof meta>
export const Playground: Story = {}
export const PlaygroundInteraction: Story = {
  ...Playground,
  tags: ['!dev', '!autodocs', '!manifest'],
  play: async ({ canvas, userEvent }) => {
    const anchor = canvas.getByRole('link')
    await userEvent.hover(anchor)
    await waitFor(() => expect(screen.getByText('Art director · Copenhagen')).toBeVisible())
    await userEvent.unhover(anchor)
  },
}

export const Solid: Story = { args: { variant: 'solid' } }
