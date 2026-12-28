import type { Meta, StoryObj } from '@storybook/react-vite'
import { expect, waitFor } from 'storybook/test'
import { Variants } from './Variants'

const meta = {
  title: 'Explore/Variants',
  id: 'start-here-variants',
  component: Variants,
  parameters: { standalone: true, controls: { disable: true } },
  render: (_, { globals }) => (
    <Variants
      key={globals.mode}
      initialMode={
        globals.mode === 'dark' ||
        (globals.mode === 'system' && matchMedia('(prefers-color-scheme:dark)').matches)
          ? 'dark'
          : 'light'
      }
    />
  ),
} satisfies Meta<typeof Variants>
export default meta
type Story = StoryObj<typeof meta>
export const TryVariants: Story = {}
export const Customize: Story = {
  tags: ['!dev', '!autodocs', '!manifest'],
  play: async ({ canvas, userEvent }) => {
    await userEvent.click(canvas.getByRole('radio', { name: 'Large' }))
    await userEvent.selectOptions(canvas.getByLabelText('Fields'), 'underline')
    await userEvent.click(canvas.getByRole('radio', { name: 'Solid' }))
    const title = canvas.getByRole('textbox', { name: 'Title' })
    await expect(title).toHaveAttribute('data-size', 'lg')
    await expect(title).toHaveAttribute('data-variant', 'underline')
    const submit = canvas.getByRole('button', { name: 'Save proof' })
    await expect(submit).toHaveAttribute('data-variant', 'solid')
    await expect(submit.querySelector('.fc-optics')).toBeNull()
    await expect(canvas.getByRole('region', { name: 'JSX code' })).toHaveTextContent(
      'variant="underline" size="lg"',
    )
    await userEvent.click(submit)
    await waitFor(() => expect(canvas.getByText('Sea glass · 12 × matte')).toBeVisible())
    await userEvent.selectOptions(canvas.getByLabelText('Density'), 'compact')
    await expect(canvas.getByRole('table')).toHaveAttribute('data-density', 'compact')
  },
}
