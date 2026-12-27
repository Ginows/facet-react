import type { Meta, StoryObj } from '@storybook/react-vite'
import { Label } from '../src'

const meta = {
  title: 'Forms/Label',
  component: Label,
  tags: ['autodocs'],
  parameters: {
    docs: { description: { component: 'Connect htmlFor to the id of a native form control.' } },
  },
  args: { htmlFor: 'print-proof', children: 'Show proof' },
} satisfies Meta<typeof Label>
export default meta
type Story = StoryObj<typeof meta>
export const Playground: Story = {
  render: (args) => (
    <div>
      <input type="checkbox" id="print-proof" /> <Label {...args} />
    </div>
  ),
}
