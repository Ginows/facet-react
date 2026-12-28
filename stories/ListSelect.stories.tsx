import type { Meta, StoryObj } from '@storybook/react-vite'
import { ListSelect } from '../src'
import { expect, waitFor, screen, fn } from 'storybook/test'
const meta = {
  title: 'Forms/ListSelect',
  component: ListSelect,
  tags: ['autodocs'],
  parameters: {
    docs: {
      description: {
        component:
          'A themed, keyboard-navigable single select. Use a unique nonempty string for each option value. For a platform picker and native option elements, use Select.',
      },
    },
  },
  args: {
    variant: 'outline',
    popupVariant: 'glass',
    size: 'md',
    label: 'Location',
    name: 'city',
    onValueChange: fn(),
    options: [
      { label: 'Copenhagen', value: 'CPH' },
      { label: 'Tokyo', value: 'TYO' },
      { label: 'Osaka', value: 'OSA' },
      { label: 'Lisbon', value: 'LIS', disabled: true },
    ],
  },
} satisfies Meta<typeof ListSelect>
export default meta
type Story = StoryObj<typeof meta>
export const Playground: Story = {}
export const PlaygroundInteraction: Story = {
  ...Playground,
  tags: ['!dev', '!autodocs', '!manifest'],
  play: async ({ canvas, userEvent, args }) => {
    const trigger = canvas.getByRole('combobox', { name: /Location/ })
    await userEvent.click(trigger)
    const option = await screen.findByRole('option', { name: 'Tokyo' })
    await userEvent.click(option)
    await expect(args.onValueChange).toHaveBeenCalledWith('TYO')
    await expect(trigger).toHaveTextContent('Tokyo')
    await waitFor(() => expect(trigger).toHaveFocus())
  },
}

export const Filled: Story = { args: { variant: 'filled', size: 'sm' } }
export const Underline: Story = { args: { variant: 'underline', size: 'lg' } }
