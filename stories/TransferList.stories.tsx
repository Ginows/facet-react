import type { Meta, StoryObj } from '@storybook/react-vite'
import { TransferList } from '../src'
import { expect, fn } from 'storybook/test'
const meta = {
  title: 'Forms/TransferList',
  component: TransferList,
  tags: ['autodocs'],
  parameters: {
    docs: {
      description: {
        component:
          'Choose entries on either side, then move them with Add or Remove. value holds the selected keys. A form receives each chosen value under the same name.',
      },
    },
  },
  args: {
    name: 'editors',
    options: [
      { label: 'Luca', value: 'lv' },
      { label: 'Mira', value: 'mp' },
      { label: 'Sol', value: 'sc', disabled: true },
    ],
    defaultValue: ['mp'],
    onValueChange: fn(),
  },
} satisfies Meta<typeof TransferList>
export default meta
type Story = StoryObj<typeof meta>
export const Playground: Story = {}
export const PlaygroundInteraction: Story = {
  ...Playground,
  tags: ['!dev', '!autodocs', '!manifest'],
  play: async ({ canvas, userEvent, args }) => {
    const add = canvas.getByText('Add')
    await expect(add).toBeDisabled()
    await userEvent.click(canvas.getByLabelText('Luca'))
    await userEvent.click(add)
    await expect(args.onValueChange).toHaveBeenCalledWith(['mp', 'lv'])
    await expect(canvas.getByText('Selected · 2')).toBeVisible()
    await expect(canvas.getByLabelText('Sol')).toBeDisabled()
  },
}
