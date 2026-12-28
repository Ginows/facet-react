import type { Meta, StoryObj } from '@storybook/react-vite'
import { expect, screen, waitFor, within } from 'storybook/test'
import { Pressroom } from './Pressroom'
const meta = {
  title: 'Examples/Pressroom',
  id: 'start-here-pressroom',
  component: Pressroom,
  parameters: { standalone: true, controls: { disable: true } },
  render: (_, { globals }) => (
    <Pressroom
      key={globals.mode}
      initialMode={
        globals.mode === 'dark' ||
        (globals.mode === 'system' && matchMedia('(prefers-color-scheme:dark)').matches)
          ? 'dark'
          : 'light'
      }
    />
  ),
} satisfies Meta<typeof Pressroom>
export default meta
type Story = StoryObj<typeof meta>
export const Studio: Story = {}
export const Night: Story = { globals: { mode: 'dark' } }
export const Remix: Story = {
  tags: ['!dev', '!autodocs', '!manifest'],
  play: async ({ canvas, userEvent }) => {
    await userEvent.click(canvas.getByRole('button', { name: 'New print' }))
    const dialog = within(await screen.findByRole('dialog', { name: 'New print' }))
    const image = dialog.getByRole('img')
    const before = image.getAttribute('src')
    await userEvent.type(dialog.getByLabelText('Print title'), 'May edition')
    await userEvent.click(dialog.getByRole('switch', { name: 'Mirror' }))
    await expect(image.getAttribute('src')).not.toBe(before)
    await userEvent.click(dialog.getByRole('button', { name: 'Add to library' }))
    await waitFor(() => expect(screen.queryByRole('dialog')).toBeNull())
    await userEvent.click(canvas.getByRole('button', { name: /Open May edition/ }))
    const detail = within(await screen.findByRole('dialog', { name: 'May edition' }))
    await userEvent.click(detail.getByRole('button', { name: 'Increase' }))
    await userEvent.click(detail.getByRole('button', { name: 'Add to queue' }))
    await waitFor(() => expect(screen.queryByRole('dialog')).toBeNull())
    await userEvent.click(canvas.getByRole('button', { name: /Queue/ }))
    await expect(await canvas.findByRole('table')).toHaveAccessibleName('7 copies across 3 designs')
    await userEvent.click(canvas.getByRole('button', { name: 'Remove May edition from queue' }))
    await expect(canvas.getByRole('table')).toHaveAccessibleName('5 copies across 2 designs')
  },
}
export const Collect: Story = {
  tags: ['!dev', '!autodocs', '!manifest'],
  play: async ({ canvas, userEvent }) => {
    await userEvent.click(canvas.getByRole('button', { name: 'Save Last ferry' }))
    await userEvent.click(canvas.getByRole('button', { name: 'Saved' }))
    await userEvent.click(canvas.getByRole('radio', { name: 'List' }))
    await userEvent.type(canvas.getByRole('searchbox'), 'ferry')
    await expect(canvas.getByText('1 print')).toBeVisible()
    await expect(canvas.getByRole('button', { name: 'Save Last ferry' })).toHaveAttribute(
      'aria-pressed',
      'true',
    )
    await userEvent.click(canvas.getByRole('button', { name: 'Save Last ferry' }))
    await userEvent.click(canvas.getByRole('button', { name: 'Clear filters' }))
    await expect(canvas.getByText('2 prints')).toBeVisible()
  },
}
