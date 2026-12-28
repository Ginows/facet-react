import type { Meta, StoryObj } from '@storybook/react-vite'
import { Combobox } from '../src'
import { expect, waitFor, screen, fn } from 'storybook/test'
const meta = {
  title: 'Forms/Combobox',
  component: Combobox,
  tags: ['autodocs'],
  parameters: {
    docs: {
      description: {
        component:
          'Filter a list by its display label and submit the selected key. A cleared choice is null. Use Autocomplete to allow text outside the list.',
      },
    },
  },
  args: {
    variant: 'outline',
    popupVariant: 'glass',
    size: 'md',
    label: 'Destination',
    name: 'city',
    placeholder: 'Search cities',
    onValueChange: fn(),
    options: [
      { label: 'Copenhagen', value: 'CPH' },
      { label: 'Tokyo', value: 'TYO' },
      { label: 'Osaka', value: 'OSA' },
      { label: 'Lisbon', value: 'LIS', disabled: true },
    ],
  },
} satisfies Meta<typeof Combobox>
export default meta
type Story = StoryObj<typeof meta>
export const Playground: Story = {}
export const PlaygroundInteraction: Story = {
  ...Playground,
  tags: ['!dev', '!autodocs', '!manifest'],
  play: async ({ args, canvas, userEvent }) => {
    const field = canvas.getByRole('combobox', { name: 'Destination' })
    await userEvent.type(field, 'tok')
    await waitFor(() => expect(screen.getByRole('listbox', { name: 'Destination' })).toBeVisible())
    await expect(await screen.findByRole('option', { name: 'Tokyo' })).toBeInTheDocument()
    await userEvent.keyboard('{ArrowDown}{Enter}')
    await expect(args.onValueChange).toHaveBeenCalledWith('TYO')
    await expect(field).toHaveValue('Tokyo')
  },
}
export const Selected: Story = { args: { defaultValue: 'CPH' } }
export const Invalid: Story = { args: { error: 'Choose a destination.' } }

export const Filled: Story = { args: { variant: 'filled', size: 'sm' } }
export const Underline: Story = { args: { variant: 'underline', size: 'lg' } }
