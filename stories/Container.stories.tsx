import type { Meta, StoryObj } from '@storybook/react-vite'
import { Container, Card } from '../src'

const meta = {
  title: 'Layout/Container',
  component: Container,
  tags: ['autodocs'],
  parameters: {
    wide: true,
    docs: {
      description: {
        component:
          'Center a page or a section. The gutter is part of the maximum width, so it remains inside a narrow parent.',
      },
    },
  },
  args: { maxWidth: 550, children: <Card>Centered within 550px</Card> },
} satisfies Meta<typeof Container>
export default meta
type Story = StoryObj<typeof meta>
export const Playground: Story = {}
