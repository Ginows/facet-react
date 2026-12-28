import { onPrint } from './onPrint'
import type { Meta, StoryObj } from '@storybook/react-vite'
import { Sidebar } from '../src'
import { House, Library, Users } from 'lucide-react'
const meta = {
  title: 'Navigation/Sidebar',
  component: Sidebar,
  tags: ['autodocs'],
  parameters: {
    docs: {
      description: {
        component:
          'Group related destinations. Set current to the selected href. An AppShell places these links in a horizontal strip on smaller screens.',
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
} satisfies Meta<typeof Sidebar>
export default meta
type Story = StoryObj<typeof meta>
export const Playground: Story = {}

export const Glass: Story = { decorators: [onPrint(2)], args: { variant: 'glass' } }
