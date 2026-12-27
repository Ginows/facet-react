import type { Meta, StoryObj } from '@storybook/react-vite'
import { Field } from '../src'
import { expect } from 'storybook/test'
const meta = {
  title: 'Forms/Field',
  component: Field,
  tags: ['autodocs'],
  parameters: {
    docs: {
      description: {
        component:
          'Wrap a custom labelable control. The generated id, description and invalid state are forwarded to that single child. Facet inputs already accept label, hint and error.',
      },
    },
  },
  args: {
    label: 'Binding',
    hint: 'Select a finish.',
    children: (
      <select defaultValue="thread">
        <option value="thread">Thread</option>
        <option value="staple">Staple</option>
      </select>
    ),
  },
} satisfies Meta<typeof Field>
export default meta
type Story = StoryObj<typeof meta>
export const Playground: Story = {}
export const Invalid: Story = {
  args: { error: 'Choose an available binding.' },
  play: async ({ canvas }) => {
    const select = canvas.getByRole('combobox', { name: 'Binding' })
    await expect(select).toHaveAttribute('aria-invalid', 'true')
    await expect(select).toHaveAccessibleDescription('Choose an available binding.')
  },
}
