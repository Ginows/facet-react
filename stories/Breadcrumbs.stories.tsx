import type { Meta, StoryObj } from '@storybook/react-vite'
import { Breadcrumbs } from '../src'

const meta = {
  title: 'Navigation/Breadcrumbs',
  component: Breadcrumbs,
  tags: ['autodocs'],
  parameters: {
    docs: {
      description: {
        component:
          'Show the path to the current page. Provide href for each navigable ancestor. The last item receives aria-current.',
      },
    },
  },
  args: {
    items: [
      { label: 'Studio', href: '#studio' },
      { label: 'Editions', href: '#editions' },
      { label: 'Current No. 7' },
    ],
  },
} satisfies Meta<typeof Breadcrumbs>
export default meta
type Story = StoryObj<typeof meta>
export const Playground: Story = {}
