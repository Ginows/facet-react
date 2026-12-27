import type { Meta, StoryObj } from '@storybook/react-vite'
import { AspectRatio, Card } from '../src'

const meta = {
  title: 'Layout/AspectRatio',
  component: AspectRatio,
  tags: ['autodocs'],
  parameters: {
    docs: {
      description: {
        component:
          'Reserve space for media before it loads. Direct images and videos crop to fill the frame.',
      },
    },
  },
  args: {
    ratio: 16 / 9,
    children: (
      <div
        style={{
          height: '100%',
          display: 'grid',
          placeItems: 'center',
          background: 'var(--facet-glass)',
        }}
      >
        16 × 9
      </div>
    ),
  },
} satisfies Meta<typeof AspectRatio>
export default meta
type Story = StoryObj<typeof meta>
export const Playground: Story = {}
export const Square: Story = { args: { ratio: 1, children: <Card>Square crop</Card> } }
