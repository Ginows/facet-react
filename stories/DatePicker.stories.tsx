import type { Meta, StoryObj } from '@storybook/react-vite'
import { DatePicker } from '../src'
import { expect, waitFor, screen, fn } from 'storybook/test'
const meta = {
  title: 'Forms/DatePicker',
  component: DatePicker,
  tags: ['autodocs'],
  parameters: {
    docs: {
      description: {
        component:
          'Type directly into a native date field or use the calendar. The browser validates min, max and required, and submits the value as YYYY-MM-DD.',
      },
    },
  },
  args: {
    variant: 'outline',
    popupVariant: 'glass',
    size: 'md',
    label: 'Delivery',
    name: 'delivery',
    defaultValue: '2026-03-16',
    min: '2026-03-15',
    max: '2026-03-30',
    onValueChange: fn(),
  },
} satisfies Meta<typeof DatePicker>
export default meta
type Story = StoryObj<typeof meta>
export const Playground: Story = {}
export const PlaygroundInteraction: Story = {
  ...Playground,
  tags: ['!dev', '!autodocs', '!manifest'],
  play: async ({ canvas, userEvent, args }) => {
    await userEvent.click(canvas.getByLabelText('Choose date'))
    await waitFor(() => expect(screen.getByText('14')).toBeDisabled())
    await userEvent.click(screen.getByText('24'))
    await expect(canvas.getByLabelText('Delivery')).toHaveValue('2026-03-24')
    await expect(args.onValueChange).toHaveBeenCalledWith('2026-03-24')
  },
}
export const Disabled: Story = { args: { disabled: true } }

export const Filled: Story = { args: { variant: 'filled', size: 'sm' } }
export const Underline: Story = { args: { variant: 'underline', size: 'lg' } }
