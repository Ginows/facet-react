import type { Meta, StoryObj } from '@storybook/react-vite'
import { Slider } from '../src'

import { expect } from 'storybook/test'
const meta = {
  title: 'Forms/Slider',
  component: Slider,
  tags: ['autodocs'],
  parameters: {
    docs: {
      description: {
        component:
          'One numeric value. Use onValueChange for a live preview and onValueCommit for expensive work. Add aria-valuetext for non-obvious units.',
      },
    },
  },
  args: { variant: 'glass', 'aria-label': 'Volume', defaultValue: 60, step: 5, min: 0, max: 100 },
} satisfies Meta<typeof Slider>
export default meta
type Story = StoryObj<typeof meta>
export const Playground: Story = {}
export const PlaygroundInteraction: Story = {
  ...Playground,
  tags: ['!dev', '!autodocs', '!manifest'],
  play: async ({ canvas, userEvent }) => {
    const slider = canvas.getByRole('slider')
    slider.focus()
    await userEvent.keyboard('{ArrowRight}')
    await expect(slider).toHaveAttribute('aria-valuenow', '65')
  },
}
export const Disabled: Story = { args: { disabled: true } }

export const Solid: Story = { args: { variant: 'solid' } }
