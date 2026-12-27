import type { Meta, StoryObj } from '@storybook/react-vite'
import { NumberInput } from '../src'
import { expect, fn } from 'storybook/test'
const meta = {
  title: 'Forms/NumberInput',
  component: NumberInput,
  tags: ['autodocs'],
  parameters: {
    docs: {
      description: {
        component:
          'Typed numbers with step controls and optional locale formatting. An empty value is null. Use onValueCommitted for work that should wait until the user finishes editing.',
      },
    },
  },
  args: {
    variant: 'outline',
    size: 'md',
    label: 'Copies',
    name: 'copies',
    defaultValue: 2,
    min: 1,
    max: 4,
    onValueChange: fn(),
  },
} satisfies Meta<typeof NumberInput>
export default meta
type Story = StoryObj<typeof meta>
export const Playground: Story = {}
export const PlaygroundInteraction: Story = {
  ...Playground,
  tags: ['!dev', '!autodocs', '!manifest'],
  play: async ({ canvas, userEvent }) => {
    const field = canvas.getByLabelText('Copies')
    await userEvent.click(canvas.getByLabelText('Increase'))
    await expect(field).toHaveValue('3')
    await userEvent.click(canvas.getByLabelText('Increase'))
    await expect(canvas.getByLabelText('Increase')).toBeDisabled()
    await userEvent.click(field)
    await userEvent.keyboard('{ArrowDown}')
    await expect(field).toHaveValue('3')
  },
}
export const Price: Story = {
  args: {
    label: 'Price',
    format: { style: 'currency', currency: 'EUR' },
    locale: 'nl-BE',
    defaultValue: 21.5,
    max: undefined,
    step: 0.5,
  },
}

export const Filled: Story = { args: { variant: 'filled', size: 'sm' } }
export const Underline: Story = { args: { variant: 'underline', size: 'lg' } }
