import type { Meta, StoryObj } from '@storybook/react-vite'
import { MultiSelect } from '../src'
import { expect, waitFor, screen, fn } from 'storybook/test'
const meta = {
  title: 'Forms/MultiSelect',
  component: MultiSelect,
  tags: ['autodocs'],
  parameters: {
    docs: {
      description: {
        component:
          'A searchable set of choices with removable chips. Pass an array of string values. Submit the selections with FormData.getAll(name).',
      },
    },
  },
  args: {
    variant: 'outline',
    popupVariant: 'glass',
    size: 'md',
    label: 'Markets',
    name: 'markets',
    placeholder: 'Add a city',
    defaultValue: ['CPH'],
    onValueChange: fn(),
    options: [
      { label: 'Copenhagen', value: 'CPH' },
      { label: 'Tokyo', value: 'TYO' },
      { label: 'Osaka', value: 'OSA' },
      { label: 'Lisbon', value: 'LIS', disabled: true },
    ],
  },
} satisfies Meta<typeof MultiSelect>
export default meta
type Story = StoryObj<typeof meta>
export const Playground: Story = {}
export const PlaygroundInteraction: Story = {
  ...Playground,
  tags: ['!dev', '!autodocs', '!manifest'],
  play: async ({ args, canvas, userEvent }) => {
    const input = canvas.getByRole('combobox', { name: 'Markets' })
    await userEvent.type(input, 'osa')
    await waitFor(() => expect(screen.getByRole('listbox', { name: 'Markets' })).toBeVisible())
    await userEvent.click(await screen.findByRole('option', { name: 'Osaka' }))
    await expect(args.onValueChange).toHaveBeenLastCalledWith(['CPH', 'OSA'])
    // Choosing a filtered result closes the popup. Escape on a closed
    // combobox clears the selection, so reopen it to test dismissal.
    await waitFor(() => expect(input).toHaveAttribute('aria-expanded', 'false'))
    await expect(canvas.getByLabelText('Remove Osaka')).toBeInTheDocument()
    await userEvent.click(canvas.getByRole('button', { name: 'Show choices' }))
    await waitFor(() => expect(input).toHaveAttribute('aria-expanded', 'true'))
    await userEvent.keyboard('{Escape}')
    await waitFor(() => expect(input).toHaveAttribute('aria-expanded', 'false'))
    await userEvent.click(canvas.getByLabelText('Remove Copenhagen'))
    await expect(args.onValueChange).toHaveBeenLastCalledWith(['OSA'])
  },
}

export const Filled: Story = { args: { variant: 'filled', size: 'sm' } }
export const Underline: Story = { args: { variant: 'underline', size: 'lg' } }
