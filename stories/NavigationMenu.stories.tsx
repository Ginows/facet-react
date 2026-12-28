import type { Meta, StoryObj } from '@storybook/react-vite'
import { NavigationMenu } from '../src'
import { expect, waitFor, screen } from 'storybook/test'
const meta = {
  title: 'Navigation/NavigationMenu',
  component: NavigationMenu,
  tags: ['autodocs'],
  parameters: {
    docs: {
      description: {
        component:
          'Use native links for destinations and a labeled set of links for a dropdown. Arrow keys navigate an open menu. Escape restores focus.',
      },
    },
  },
  args: {
    variant: 'glass',
    'aria-label': 'Studio',
    current: '#files',
    items: [
      { label: 'Files', href: '#files' },
      {
        label: 'Projects',
        links: [
          { label: 'Latest', href: '#latest' },
          { label: 'Archive', href: '#archive' },
        ],
      },
      { label: 'Settings', href: '#settings' },
    ],
  },
} satisfies Meta<typeof NavigationMenu>
export default meta
type Story = StoryObj<typeof meta>
export const Playground: Story = {}
export const PlaygroundInteraction: Story = {
  ...Playground,
  tags: ['!dev', '!autodocs', '!manifest'],
  play: async ({ canvas, userEvent }) => {
    const projects = canvas.getByRole('button', { name: 'Projects' })
    projects.focus()
    await userEvent.keyboard('{Enter}')
    await expect(await screen.findByRole('menuitem', { name: 'Latest' })).toHaveAttribute(
      'href',
      '#latest',
    )
    await userEvent.keyboard('{Escape}')
    await waitFor(() => expect(projects).toHaveFocus())
  },
}

export const Solid: Story = { args: { variant: 'solid' } }
