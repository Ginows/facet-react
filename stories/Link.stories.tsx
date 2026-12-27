import type { Meta, StoryObj } from '@storybook/react-vite'
import { Link } from '../src'

const meta = {
  title: 'Typography/Link',
  component: Link,
  tags: ['autodocs'],
  parameters: {
    docs: {
      description: { component: 'A native anchor with a visible underline and keyboard focus.' },
    },
  },
  args: { href: 'https://github.com/Ginows/facet-react', children: 'Read the source' },
} satisfies Meta<typeof Link>
export default meta
type Story = StoryObj<typeof meta>
export const Playground: Story = {}
