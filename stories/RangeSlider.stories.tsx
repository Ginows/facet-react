import type { Meta, StoryObj } from '@storybook/react-vite'
import { RangeSlider } from '../src'
import { expect } from 'storybook/test'
const meta = {
  title: 'Forms/RangeSlider',
  component: RangeSlider,
  tags: ['autodocs'],
  parameters: {
    docs: {
      description: {
        component:
          'Use two named thumbs for an inclusive interval. Arrow keys move an individual thumb. Pass minStepsBetweenThumbs to preserve a minimum gap.',
      },
    },
  },
  args: {
    variant: 'glass',
    'aria-label': 'Price range',
    labels: ['Minimum', 'Maximum'],
    min: 0,
    max: 500,
    step: 5,
    defaultValue: [50, 280],
    minStepsBetweenThumbs: 2,
    formatValue: (n) => n + ' euros',
  },
} satisfies Meta<typeof RangeSlider>
export default meta
type Story = StoryObj<typeof meta>
export const Playground: Story = {}
export const PlaygroundInteraction: Story = {
  ...Playground,
  tags: ['!dev', '!autodocs', '!manifest'],
  play: async ({ canvas, userEvent }) => {
    const low = canvas.getByRole('slider', { name: 'Minimum' })
    const high = canvas.getByRole('slider', { name: 'Maximum' })
    low.focus()
    await userEvent.keyboard('{ArrowRight}')
    await expect(low).toHaveAttribute('aria-valuenow', '55')
    await expect(low).toHaveAttribute('aria-valuetext', '55 euros')
    await expect(high).toHaveAttribute('aria-valuenow', '280')
  },
}

export const Solid: Story = { args: { variant: 'solid' } }
