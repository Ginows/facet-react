import type { Meta, StoryObj } from '@storybook/react-vite'
import { expect, screen, waitFor } from 'storybook/test'
import { Reactions } from './Reactions'

const meta = {
  title: 'Examples/Reactions',
  id: 'start-here-reactions',
  component: Reactions,
  parameters: { standalone: true, controls: { disable: true } },
  render: (_, { globals }) => (
    <Reactions
      key={globals.mode}
      initialMode={
        globals.mode === 'dark' ||
        (globals.mode === 'system' && matchMedia('(prefers-color-scheme:dark)').matches)
          ? 'dark'
          : 'light'
      }
    />
  ),
} satisfies Meta<typeof Reactions>
export default meta
type Story = StoryObj<typeof meta>

export const CoverVote: Story = {}
export const VoteAndChangeInks: Story = {
  tags: ['!dev', '!autodocs', '!manifest'],
  play: async ({ canvas, userEvent }) => {
    const button = (name: string) => canvas.getByRole('button', { name })
    const first = button('Upvote Last ferry')
    const second = button('Upvote In bloom')
    await userEvent.click(second)
    await expect(first).toHaveAttribute('aria-pressed', 'false')
    await expect(first).toHaveAccessibleDescription('47')
    await expect(second).toHaveAttribute('aria-pressed', 'true')
    await expect(second).toHaveAccessibleDescription('36')
    await userEvent.click(button('Save Outer reef'))
    await userEvent.click(canvas.getByRole('radio', { name: 'Solid' }))
    await expect(button('Save Outer reef')).toHaveAttribute('aria-pressed', 'true')
    await expect(second).toHaveAttribute('data-variant', 'solid')
    const artwork = canvas.getByAltText(/oversized poppy/)
    const before = artwork.getAttribute('src')
    await userEvent.click(button('Change inks for In bloom'))
    await expect(await screen.findByRole('menu')).toHaveAttribute('data-variant', 'solid')
    await userEvent.click(screen.getByText('Cherry'))
    await waitFor(() => expect(artwork.getAttribute('src')).not.toBe(before))
    await expect(artwork).toHaveAccessibleName('In bloom in Cherry inks')
    await userEvent.click(button('Reset demo'))
    await expect(canvas.getByAltText(/oversized poppy/)).toHaveAttribute('src', before)
    await expect(button('Upvote Last ferry')).toHaveAttribute('aria-pressed', 'true')
  },
}
