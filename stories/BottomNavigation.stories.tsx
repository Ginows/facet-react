import { onPrint } from './onPrint'
import type { Meta, StoryObj } from '@storybook/react-vite'
import { BottomNavigation } from '../src'
import { House, Library, Users } from 'lucide-react'
const meta = {
  title: 'Navigation/BottomNavigation',
  component: BottomNavigation,
  tags: ['autodocs'],
  parameters: {
    docs: {
      description: {
        component:
          'Offer a short, thumb-friendly set of destinations with visible labels. Place this nav in your page footer.',
      },
    },
  },
  args: {
    variant: 'solid',
    'aria-label': 'Studio',
    current: '#library',
    items: [
      { href: '#home', label: 'Home', icon: <House size={18} /> },
      { href: '#library', label: 'Library', icon: <Library size={18} /> },
      { href: '#people', label: 'People', icon: <Users size={18} /> },
    ],
  },
} satisfies Meta<typeof BottomNavigation>
export default meta
type Story = StoryObj<typeof meta>
export const Playground: Story = {}

export const Glass: Story = { decorators: [onPrint(5, 'end')], args: { variant: 'glass' } }
