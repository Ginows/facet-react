import type { Meta, StoryObj } from '@storybook/react-vite'
import { Calendar } from '../src'
import { expect, fn } from 'storybook/test'
const meta = {
  title: 'Forms/Calendar',
  component: Calendar,
  tags: ['autodocs'],
  parameters: {
    docs: {
      description: {
        component:
          'Select a local day without converting it into a timestamp. Use YYYY-MM-DD values and an empty string to clear. Arrow keys move by day and week.',
      },
    },
  },
  args: {
    'aria-label': 'Proof date',
    defaultValue: '2026-03-16',
    today: '2026-03-16',
    onValueChange: fn(),
    weekStartsOn: 1,
  },
} satisfies Meta<typeof Calendar>
export default meta
type Story = StoryObj<typeof meta>
export const Playground: Story = {}
export const PlaygroundInteraction: Story = {
  ...Playground,
  tags: ['!dev', '!autodocs', '!manifest'],
  play: async ({ canvas, userEvent, args }) => {
    const day = canvas.getByText('17')
    await userEvent.click(day)
    await expect(args.onValueChange).toHaveBeenCalledWith('2026-03-17')
    await userEvent.keyboard('{ArrowRight}{Enter}')
    await expect(args.onValueChange).toHaveBeenCalledWith('2026-03-18')
  },
}
export const Bounded: Story = { args: { min: '2026-03-10', max: '2026-03-23' } }
