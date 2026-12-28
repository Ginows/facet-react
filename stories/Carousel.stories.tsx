import type { Meta, StoryObj } from '@storybook/react-vite'
import { Carousel, Image } from '../src'
import { expect } from 'storybook/test'
import { prints } from './prints'
const meta = {
  title: 'Data display/Carousel',
  component: Carousel,
  tags: ['autodocs'],
  parameters: {
    docs: {
      description: {
        component:
          'A manually advanced carousel with touch gestures, next and previous buttons, and position announcements. The first slide is index 0. Keep persistent state outside the slides. Overlay controls on images with the glass or solid variant. Use inline for slides with text or buttons.',
      },
    },
  },
  args: {
    variant: 'inline',
    'aria-label': 'Studio prints',
    items: prints.map((image) => <Image key={image.alt} {...image} ratio={1.6} />),
  },
} satisfies Meta<typeof Carousel>
export default meta
type Story = StoryObj<typeof meta>
export const Playground: Story = {}
export const PlaygroundInteraction: Story = {
  ...Playground,
  tags: ['!dev', '!autodocs', '!manifest'],
  play: async ({ canvas, userEvent }) => {
    await expect(canvas.getByLabelText('Previous slide')).toBeDisabled()
    await userEvent.click(canvas.getByLabelText('Next slide'))
    await expect(canvas.getByRole('img')).toHaveAccessibleName(prints[1].alt)
  },
}
export const Loop: Story = { args: { loop: true } }

export const Glass: Story = { args: { variant: 'glass', loop: true } }
export const Solid: Story = { args: { variant: 'solid' } }
