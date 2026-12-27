import type { Meta, StoryObj } from '@storybook/react-vite'
import { ToggleGroup } from '../src'
import { expect, waitFor } from 'storybook/test'
const meta = {
  title: 'Actions/ToggleGroup',
  component: ToggleGroup,
  tags: ['autodocs'],
  parameters: {
    docs: {
      description: {
        component:
          'Choose one option or, with multiple, a set of independent options. Arrow keys move focus. A single choice can be cleared.',
      },
    },
  },
  args: {
    variant: 'glass',
    size: 'md',
    'aria-label': 'Alignment',
    options: [
      { label: 'Left', value: 'left' },
      { label: 'Center', value: 'center' },
      { label: 'Right', value: 'right' },
    ],
  },
} satisfies Meta<typeof ToggleGroup>
export default meta
type Story = StoryObj<typeof meta>
export const Playground: Story = {}
export const Multi: Story = {
  args: {
    multiple: true,
    'aria-label': 'Text style',
    options: [
      { label: 'Bold', value: 'b' },
      { label: 'Italic', value: 'i' },
    ],
  },
}
export const MultiInteraction: Story = {
  ...Multi,
  tags: ['!dev', '!autodocs', '!manifest'],
  play: async ({ canvas, userEvent }) => {
    const [a, b] = canvas.getAllByRole('button')
    await userEvent.click(a)
    await userEvent.keyboard('{ArrowRight}')
    await waitFor(() => expect(b).toHaveFocus())
    await userEvent.keyboard(' ')
    await expect(a).toHaveAttribute('aria-pressed', 'true')
    await expect(b).toHaveAttribute('aria-pressed', 'true')
  },
}

export const Solid: Story = { args: { variant: 'solid', size: 'sm', defaultValue: 'center' } }
