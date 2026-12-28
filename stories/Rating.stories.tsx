import type { Meta, StoryObj } from '@storybook/react-vite'
import { Rating } from '../src'
import { expect, fn } from 'storybook/test'
const meta = {
  title: 'Forms/Rating',
  component: Rating,
  tags: ['autodocs'],
  parameters: {
    docs: {
      description: {
        component:
          'An integer score backed by a radio group. Supply a label for the question and getLabel for custom or translated choices.',
      },
    },
  },
  args: {
    variant: 'glass',
    'aria-label': 'Print quality',
    name: 'score',
    defaultValue: 3,
    onValueChange: fn(),
  },
} satisfies Meta<typeof Rating>
export default meta
type Story = StoryObj<typeof meta>
export const Playground: Story = {}
export const PlaygroundInteraction: Story = {
  ...Playground,
  tags: ['!dev', '!autodocs', '!manifest'],
  play: async ({ canvas, userEvent, args }) => {
    await userEvent.click(canvas.getByLabelText('2 stars'))
    await userEvent.keyboard('{ArrowRight}')
    await expect(canvas.getByLabelText('3 stars')).toBeChecked()
    await expect(args.onValueChange).toHaveBeenLastCalledWith(3)
  },
}

export const Solid: Story = { args: { variant: 'solid' } }
