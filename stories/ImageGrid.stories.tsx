import type { Meta, StoryObj } from '@storybook/react-vite'
import { ImageGrid } from '../src'
import { prints } from './prints'
const meta = {
  title: 'Data display/ImageGrid',
  component: ImageGrid,
  tags: ['autodocs'],
  parameters: {
    docs: {
      description: {
        component:
          'A fluid collection of lazy images. Each image accepts native attributes for alternative text and responsive sources.',
      },
    },
  },
  args: { images: prints, min: 110 },
} satisfies Meta<typeof ImageGrid>
export default meta
type Story = StoryObj<typeof meta>
export const Playground: Story = {}
