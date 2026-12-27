import type { Meta, StoryObj } from '@storybook/react-vite'
import { Toggle } from '../src'
import { expect } from 'storybook/test'
import { Star } from 'lucide-react'
const meta = {
  title: 'Actions/Toggle',
  component: Toggle,
  tags: ['autodocs'],
  parameters: {
    docs: {
      description: {
        component:
          'Use a single pressed button for an independent mode. Keep its accessible name stable in both states.',
      },
    },
  },
  args: {
    variant: 'glass',
    size: 'md',
    children: (
      <>
        <Star size={16} />
        Favorite
      </>
    ),
  },
} satisfies Meta<typeof Toggle>
export default meta
type Story = StoryObj<typeof meta>
export const Playground: Story = {}
export const PlaygroundInteraction: Story = {
  ...Playground,
  tags: ['!dev', '!autodocs', '!manifest'],
  play: async ({ canvas, userEvent }) => {
    const control = canvas.getByRole('button')
    await userEvent.click(control)
    await expect(control).toHaveAttribute('aria-pressed', 'true')
    await userEvent.keyboard(' ')
    await expect(control).toHaveAttribute('aria-pressed', 'false')
  },
}
export const Disabled: Story = { args: { disabled: true, defaultPressed: true } }

export const Solid: Story = { args: { variant: 'solid', defaultPressed: true } }
