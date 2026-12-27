import type { Meta, StoryObj } from '@storybook/react-vite'
import { ColorPicker } from '../src'
import { expect, fn } from 'storybook/test'
const meta = {
  title: 'Forms/ColorPicker',
  component: ColorPicker,
  tags: ['autodocs'],
  parameters: {
    docs: {
      description: {
        component:
          'Use an sRGB hex string with the native swatch or type a six-digit hex value. Incomplete edits revert when focus leaves the field.',
      },
    },
  },
  args: {
    variant: 'outline',
    size: 'md',
    label: 'Ink',
    name: 'ink',
    defaultValue: '#00655d',
    onValueChange: fn(),
  },
} satisfies Meta<typeof ColorPicker>
export default meta
type Story = StoryObj<typeof meta>
export const Playground: Story = {}
export const PlaygroundInteraction: Story = {
  ...Playground,
  tags: ['!dev', '!autodocs', '!manifest'],
  play: async ({ canvas, userEvent, args }) => {
    const field = canvas.getByRole('textbox', { name: 'Ink' })
    await userEvent.clear(field)
    await userEvent.type(field, '#aabbcc')
    await expect(args.onValueChange).toHaveBeenCalledWith('#aabbcc')
    await userEvent.clear(field)
    await userEvent.type(field, '#4')
    await userEvent.tab()
    await expect(field).toHaveValue('#aabbcc')
  },
}

export const Filled: Story = { args: { variant: 'filled', size: 'sm' } }
export const Underline: Story = { args: { variant: 'underline', size: 'lg' } }
