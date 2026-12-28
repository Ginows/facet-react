import type { Meta, StoryObj } from '@storybook/react-vite'
import { useState } from 'react'
import { expect, fn } from 'storybook/test'
import { Flex, ReactionButton } from '../src'

const meta = {
  title: 'Actions/ReactionButton',
  component: ReactionButton,
  tags: ['autodocs'],
  parameters: {
    docs: {
      description: {
        component:
          'Toggle a favorite, bookmark or vote. Keep aria-label stable so assistive technology announces the pressed state. Use defaultPressed for local state, or pressed and onPressedChange to own it. The optional count is the value shown to the reader. Your app updates and stores it.',
      },
    },
  },
  args: {
    'aria-label': 'Favorite',
    icon: 'heart',
    variant: 'glass',
    size: 'md',
    defaultPressed: true,
    onPressedChange: fn(),
  },
} satisfies Meta<typeof ReactionButton>
export default meta
type Story = StoryObj<typeof meta>
export const Playground: Story = {}
export const Bookmark: Story = { args: { icon: 'bookmark', 'aria-label': 'Save', size: 'lg' } }
export const Solid: Story = {
  args: { variant: 'solid', icon: 'star', 'aria-label': 'Star', count: 18 },
}

function Voting() {
  const [vote, setVote] = useState(0)
  return (
    <Flex align="center" gap={4}>
      <ReactionButton
        aria-label="Upvote"
        icon="upvote"
        pressed={vote === 1}
        onPressedChange={(on) => setVote(on ? 1 : 0)}
      />
      <span aria-live="polite">{42 + vote} points</span>
      <ReactionButton
        aria-label="Downvote"
        icon="downvote"
        pressed={vote === -1}
        onPressedChange={(on) => setVote(on ? -1 : 0)}
      />
    </Flex>
  )
}
export const VotingPair: Story = { render: () => <Voting /> }
export const Keyboard: Story = {
  args: { count: 0, defaultPressed: false },
  tags: ['!dev', '!autodocs', '!manifest'],
  play: async ({ args, canvas, userEvent }) => {
    const favorite = canvas.getByRole('button', { name: 'Favorite' })
    await expect(favorite).toHaveAccessibleDescription('0')
    await expect(favorite).toHaveAttribute('type', 'button')
    await expect(favorite).toHaveAttribute('aria-pressed', 'false')
    favorite.focus()
    await userEvent.keyboard('{Enter}')
    await expect(favorite).toHaveAttribute('aria-pressed', 'true')
    await expect(favorite.querySelector('svg')).toHaveAttribute('data-finish', 'glass')
    await expect(args.onPressedChange).toHaveBeenLastCalledWith(true)
    await userEvent.keyboard(' ')
    await expect(favorite.querySelector('svg')).toHaveAttribute('data-finish', 'outline')
    await expect(args.onPressedChange).toHaveBeenLastCalledWith(false)
  },
}
export const OneVote: Story = {
  ...VotingPair,
  tags: ['!dev', '!autodocs', '!manifest'],
  play: async ({ canvas, userEvent }) => {
    const up = canvas.getByRole('button', { name: 'Upvote' })
    const down = canvas.getByRole('button', { name: 'Downvote' })
    await userEvent.click(up)
    await expect(canvas.getByText('43 points')).toBeVisible()
    await userEvent.click(down)
    await expect(up).toHaveAttribute('aria-pressed', 'false')
    await expect(canvas.getByText('41 points')).toBeVisible()
    await userEvent.click(down)
    await expect(canvas.getByText('42 points')).toBeVisible()
  },
}
