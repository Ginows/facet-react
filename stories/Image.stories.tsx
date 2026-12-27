import { expect } from 'storybook/test'
import type { Meta, StoryObj } from '@storybook/react-vite'
import { Image } from '../src'
import { prints } from './prints'
const meta = {
  title: 'Data display/Image',
  component: Image,
  tags: ['autodocs'],
  parameters: {
    docs: {
      description: {
        component:
          'A responsive image with a stable ratio and a local failure state. Describe the subject in alt or use an empty string for decoration.',
      },
    },
  },
  args: { src: prints[0].src, alt: prints[0].alt, ratio: 1.75 },
} satisfies Meta<typeof Image>
export default meta
type Story = StoryObj<typeof meta>
export const Playground: Story = {}
export const Unavailable: Story = {
  args: { src: 'data:,', fallback: 'Preview unavailable' },
  play: async ({ canvas }) => {
    await expect(await canvas.findByText('Preview unavailable')).toBeVisible()
  },
}
