import type { Meta, StoryObj } from '@storybook/react-vite'
import { Autocomplete } from '../src'
import { expect, waitFor, screen } from 'storybook/test'
const meta = {
  title: 'Forms/Autocomplete',
  component: Autocomplete,
  tags: ['autodocs'],
  parameters: {
    docs: {
      description: {
        component:
          'Suggest familiar values without limiting the text the user can enter. The submitted value is the current text.',
      },
    },
  },
  args: {
    variant: 'outline',
    popupVariant: 'glass',
    size: 'md',
    label: 'Finish',
    name: 'finish',
    options: ['Matte', 'Gloss', 'Satin', 'Silk'],
  },
} satisfies Meta<typeof Autocomplete>
export default meta
type Story = StoryObj<typeof meta>
export const Playground: Story = {}
export const PlaygroundInteraction: Story = {
  ...Playground,
  tags: ['!dev', '!autodocs', '!manifest'],
  play: async ({ canvas, userEvent }) => {
    const input = canvas.getByRole('combobox', { name: 'Finish' })
    await userEvent.type(input, 'sa')
    await waitFor(() => expect(screen.getByRole('listbox', { name: 'Finish' })).toBeVisible())
    await userEvent.click(await screen.findByRole('option', { name: 'Satin' }))
    await expect(input).toHaveValue('Satin')
    await userEvent.clear(input)
    await userEvent.type(input, 'Uncoated')
    await userEvent.tab()
    await expect(input).toHaveValue('Uncoated')
  },
}

export const Filled: Story = { args: { variant: 'filled', size: 'sm' } }
export const Underline: Story = { args: { variant: 'underline', size: 'lg' } }
