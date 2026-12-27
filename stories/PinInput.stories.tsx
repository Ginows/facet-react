import type { Meta, StoryObj } from '@storybook/react-vite'
import { PinInput } from '../src'
import { expect, fn } from 'storybook/test'
const meta = {
  title: 'Forms/PinInput',
  component: PinInput,
  tags: ['autodocs'],
  parameters: {
    docs: {
      description: {
        component:
          'Use a visible label for the whole field. A paste fills the cells in order. The form receives a single string, including leading zeroes.',
      },
    },
  },
  args: {
    variant: 'outline',
    size: 'md',
    label: 'Verification code',
    name: 'code',
    length: 6,
    onValueComplete: fn(),
  },
} satisfies Meta<typeof PinInput>
export default meta
type Story = StoryObj<typeof meta>
export const Playground: Story = {}
export const PlaygroundInteraction: Story = {
  ...Playground,
  tags: ['!dev', '!autodocs', '!manifest'],
  play: async ({ canvas, userEvent, args }) => {
    const first = canvas.getByRole('textbox', { name: 'Verification code' })
    await userEvent.click(first)
    await userEvent.keyboard('012345')
    await expect(args.onValueComplete).toHaveBeenCalled()
    await expect((args.onValueComplete as ReturnType<typeof fn>).mock.calls[0][0]).toBe('012345')
  },
}
export const Masked: Story = { args: { mask: true, length: 4, defaultValue: '12' } }

export const Filled: Story = { args: { variant: 'filled', size: 'sm' } }
export const Underline: Story = { args: { variant: 'underline', size: 'lg' } }
